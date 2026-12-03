import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";


export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f8faf7]">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dfe8dc] border-t-[#5c9f2f]" />
            <p className="mt-4 text-sm text-[#647269]">
              Loading your dashboard...
            </p>
          </div>
        </main>
      }
    >
      <AuthenticatedDashboard />
    </Suspense>
  );
}

async function AuthenticatedDashboard() {
  await connection();

  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const name = session.user.name || "Kavya Labs User";
  const email = session.user.email || "";

  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#13251c]">
      <nav className="border-b border-[#dfe8dc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5c9f2f] text-sm font-bold text-white">
              K
            </div>

            <span className="font-bold">Kavya Labs</span>
          </div>

          <div className="flex items-center gap-4">
  <div className="flex items-center gap-3">
    {session.user.image ? (
      <img
        src={session.user.image}
        alt={name}
        className="h-9 w-9 rounded-full"
      />
    ) : (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf7e8] text-sm font-bold text-[#4f7e35]">
        {name.charAt(0)}
      </div>
    )}

    <div className="hidden text-right sm:block">
      <p className="text-sm font-semibold">{name}</p>
      <p className="text-xs text-[#718077]">{email}</p>
    </div>
  </div>

  <form
    action={async () => {
      "use server";
      await signOut({
        redirectTo: "/login",
      });
    }}
  >
    <button
      type="submit"
      className="rounded-full border border-[#dfe8dc] bg-white px-4 py-2 text-xs font-bold text-[#647269] transition hover:bg-[#f8faf7] hover:text-[#13251c]"
    >
      Logout
    </button>
  </form>
</div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5c9f2f]">
          Dashboard
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em]">
          Welcome back, {name.split(" ")[0]} 👋
        </h1>

        <p className="mt-3 text-[#647269]">
          Your Kavya Labs workspace at a glance.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-6">
            <p className="text-sm text-[#718077]">Projects</p>
            <p className="mt-3 text-4xl font-bold">3</p>
            <p className="mt-2 text-xs text-[#5c9f2f]">
              +1 this month
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-6">
            <p className="text-sm text-[#718077]">API Usage</p>
            <p className="mt-3 text-4xl font-bold">1,240</p>
            <p className="mt-2 text-xs text-[#5c9f2f]">
              Within monthly limit
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-6">
            <p className="text-sm text-[#718077]">Workspace Status</p>
            <p className="mt-3 text-2xl font-bold">Active</p>
            <p className="mt-2 text-xs text-[#5c9f2f]">
              Everything is running normally
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-[#dfe8dc] bg-white p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">Your workspace</h2>

              <p className="mt-1 text-sm text-[#718077]">
                Manage your Kavya Labs projects and activity.
              </p>
            </div>

            <div className="rounded-full bg-[#edf7e8] px-4 py-2 text-xs font-bold text-[#4f7e35]">
              Authenticated
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}