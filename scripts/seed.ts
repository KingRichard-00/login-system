import bcrypt from "bcryptjs";
import { db } from "../src/prisma/db";

async function main() {
  const email = "richard@example.com";
  const password = "Richard123!";
  const passwordHash = await bcrypt.hash(password, 12);

  const existing = await db.orm.User.where({ email }).first();

  if (existing) {
    await db.orm.User.where({ email }).update({ passwordHash });
  } else {
    await db.orm.User.create({ email, passwordHash });
  }

  console.log("Test user ready:", email);
  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
