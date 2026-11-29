import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-xl border p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold">Welcome Back</h1>

        <LoginForm />
      </div>
    </main>
  );
}
