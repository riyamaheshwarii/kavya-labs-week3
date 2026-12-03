import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8faf7] px-6">
      <div className="w-full max-w-md rounded-[2rem] border border-[#dfe8dc] bg-white p-8 shadow-[0_20px_70px_rgba(37,61,47,0.08)]">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#5c9f2f] text-lg font-bold text-white">
            K
          </div>

          <h1 className="mt-6 text-3xl font-bold">
            Welcome to Kavya Labs
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#647269]">
            Sign in to access your Kavya Labs workspace.
          </p>
        </div>

        <form
          action={async () => {
            "use server";

            await signIn("google", {
              redirectTo: "/dashboard",
            });
          }}
          className="mt-8"
        >
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#13251c] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#253d2f]"
          >
            <span className="text-lg">G</span>
            Continue with Google
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-5 text-[#89948d]">
          By continuing, you agree to the fictional Kavya Labs terms of
          service.
        </p>
      </div>
    </main>
  );
}