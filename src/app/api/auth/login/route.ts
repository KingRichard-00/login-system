import { NextRequest, NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/auth";

export const runtime = "nodejs"; // SQLite needs Node, not the Edge runtime

// Computed once, so unknown emails cost the same time as wrong passwords
let dummyHash: Promise<string> | null = null;
const getDummyHash = () => (dummyHash ??= hashPassword("dummy-password"));

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }

    // Adjust this line to match db.orm autocomplete (see point 2)
    const user = await db.orm.User.where({
      email: email.trim().toLowerCase(),
    }).first();

    const hashToCheck = user ? user.passwordHash : await getDummyHash();
    const isValid = await verifyPassword(password, hashToCheck);

    if (!user || !isValid) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const token = await createSession(String(user.id));

    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
    return response;
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
