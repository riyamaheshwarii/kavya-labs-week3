"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

type User = {
  name: string;
  email: string;
  status: "Active" | "Inactive";
  joined: string;
};

const initialUsers: User[] = [
  {
    name: "Aarav Sharma",
    email: "aarav@example.com",
    status: "Active",
    joined: "Dec 1, 2026",
  },
  {
    name: "Meera Kapoor",
    email: "meera@example.com",
    status: "Active",
    joined: "Nov 28, 2026",
  },
  {
    name: "Arjun Nair",
    email: "arjun@example.com",
    status: "Inactive",
    joined: "Nov 21, 2026",
  },
];

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState<{
    name?: string;
    email?: string;
    image?: string;
  } | null>(null);

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  /*
   * Check whether the currently logged-in Google account
   * is an authorized admin.
   */
  useEffect(() => {
    async function checkAdminSession() {
      try {
        const response = await fetch("/api/admin/session", {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (response.status === 403 || !data.isAdmin) {
          router.replace("/dashboard");
          return;
        }

        setUser(data.user);
      } catch (error) {
        console.error("Failed to check admin session:", error);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }

    checkAdminSession();
  }, [router]);


      /*
    * Search + filter
    */
    const filteredUsers = useMemo(() => {
      return users.filter((item) => {
        const matchesSearch =
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
          filter === "All" || item.status === filter;

        return matchesSearch && matchesFilter;
      });
    }, [users, search, filter]);
  /*
   * Loading screen
   */
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8faf7]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dfe8dc] border-t-[#5c9f2f]" />

          <p className="mt-4 text-sm text-[#647269]">
            Loading admin dashboard...
          </p>
        </div>
      </main>
    );
  }

  /*
   * Prevent rendering if there is no authorized user.
   */
  if (!user) {
    return null;
  }

  const name = user.name || "Admin";

  /*
   * Activate / deactivate user
   */
  function toggleUserStatus(email: string) {
    setUsers((currentUsers) =>
      currentUsers.map((item) =>
        item.email === email
          ? {
              ...item,
              status:
                item.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : item
      )
    );
  }

  /*
   * View user information
   */
  function viewUser(item: User) {
    alert(
      `User: ${item.name}\nEmail: ${item.email}\nStatus: ${item.status}\nJoined: ${item.joined}`
    );
  }

  /*
   * Export users
   */
  function exportUsers() {
    const csv = [
      ["Name", "Email", "Status", "Joined"],
      ...users.map((item) => [
        item.name,
        item.email,
        item.status,
        item.joined,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "kavya-labs-users.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#13251c]">

      {/* ================================================== */}
      {/* NAVBAR */}
      {/* ================================================== */}

      <nav className="border-b border-[#dfe8dc] bg-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 lg:px-8">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5c9f2f] text-sm font-bold text-white">
              K
            </div>

            <div>
              <p className="font-bold leading-none">
                Kavya Labs
              </p>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#89948d]">
                Admin Console
              </p>
            </div>

          </div>

          {/* Profile + logout */}
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">

              {user.image ? (
                <img
                  src={user.image}
                  alt={name}
                  className="h-9 w-9 rounded-full"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf7e8] text-sm font-bold text-[#4f7e35]">
                  {name.charAt(0)}
                </div>
              )}

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {name}
                </p>

                <p className="text-xs text-[#718077]">
                  Administrator
                </p>
              </div>

            </div>

            <button
              onClick={() =>
                signOut({
                  callbackUrl: "/login",
                })
              }
              className="rounded-full border border-[#dfe8dc] bg-white px-4 py-2 text-xs font-bold text-[#647269] transition hover:bg-[#f8faf7] hover:text-[#13251c]"
            >
              Logout
            </button>

          </div>

        </div>
      </nav>

      {/* ================================================== */}
      {/* MAIN LAYOUT */}
      {/* ================================================== */}

      <div className="mx-auto flex max-w-[1600px]">

        {/* ================================================== */}
        {/* SIDEBAR */}
        {/* ================================================== */}

        <aside className="hidden w-64 shrink-0 border-r border-[#dfe8dc] bg-white p-5 lg:block">

          <nav className="space-y-2">

            <a
              href="#overview"
              className="flex items-center gap-3 rounded-xl bg-[#edf7e8] px-4 py-3 text-sm font-bold text-[#4f7e35]"
            >
              <span>▦</span>
              Overview
            </a>

            <a
              href="#analytics"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#647269] hover:bg-[#f8faf7] hover:text-[#13251c]"
            >
              <span>↗</span>
              Analytics
            </a>

            <a
              href="#users"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#647269] hover:bg-[#f8faf7] hover:text-[#13251c]"
            >
              <span>◉</span>
              Users
            </a>

            <a
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#647269] hover:bg-[#f8faf7] hover:text-[#13251c]"
            >
              <span>←</span>
              User Dashboard
            </a>

          </nav>

        </aside>

        {/* ================================================== */}
        {/* MAIN CONTENT */}
        {/* ================================================== */}

        <section className="min-w-0 flex-1 px-6 py-10 lg:px-10">

          {/* ================================================== */}
          {/* OVERVIEW */}
          {/* ================================================== */}

          <section id="overview">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5c9f2f]">
                  Admin Dashboard
                </p>

                <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em]">
                  Welcome back, {name.split(" ")[0]}.
                </h1>

                <p className="mt-3 text-[#647269]">
                  Monitor your workspace, users and platform activity.
                </p>

              </div>

              <div className="rounded-full border border-[#dfe8dc] bg-white px-4 py-2 text-xs font-bold text-[#4f7e35]">
                ● System operational
              </div>

            </div>

            {/* STAT CARDS */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <StatCard
                title="Total Users"
                value={users.length.toString()}
                description="Registered users"
              />

              <StatCard
                title="Active Users"
                value={users
                  .filter(
                    (item) => item.status === "Active"
                  )
                  .length.toString()}
                description="Currently active"
              />

              <StatCard
                title="Inactive Users"
                value={users
                  .filter(
                    (item) => item.status === "Inactive"
                  )
                  .length.toString()}
                description="Require attention"
              />

              <StatCard
                title="Platform Usage"
                value="82%"
                description="Healthy activity"
              />

            </div>

          </section>

          {/* ================================================== */}
          {/* ANALYTICS */}
          {/* ================================================== */}

          <section
            id="analytics"
            className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]"
          >

            {/* USER GROWTH */}

            <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-7">

              <div className="flex items-center justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    User growth
                  </h2>

                  <p className="mt-1 text-sm text-[#718077]">
                    New users over the last 8 months
                  </p>

                </div>

                <span className="rounded-full bg-[#edf7e8] px-3 py-1 text-xs font-bold text-[#4f7e35]">
                  +18.4%
                </span>

              </div>

              <div className="mt-8 flex h-56 items-end gap-3">

                {[42, 50, 46, 64, 58, 73, 69, 88].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex flex-1 flex-col items-center gap-2"
                    >

                      <div
                        className="w-full rounded-t-lg bg-[#8bbd6d]"
                        style={{
                          height: `${height}%`,
                        }}
                      />

                      <span className="text-[10px] text-[#89948d]">
                        {
                          [
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Sep",
                            "Oct",
                            "Nov",
                            "Dec",
                          ][index]
                        }
                      </span>

                    </div>
                  )
                )}

              </div>

            </div>

            {/* ACTIVITY */}

            <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-7">

              <h2 className="text-xl font-bold">
                Activity
              </h2>

              <p className="mt-1 text-sm text-[#718077]">
                Platform activity summary
              </p>

              <ActivityBar
                label="Active sessions"
                percentage={74}
              />

              <ActivityBar
                label="Returning users"
                percentage={61}
              />

              <ActivityBar
                label="Feature adoption"
                percentage={83}
              />

            </div>

          </section>

          {/* ================================================== */}
          {/* USER MANAGEMENT */}
          {/* ================================================== */}

          <section
            id="users"
            className="mt-6 rounded-[1.5rem] border border-[#dfe8dc] bg-white"
          >

            {/* HEADER */}

            <div className="border-b border-[#dfe8dc] p-7">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    User management
                  </h2>

                  <p className="mt-1 text-sm text-[#718077]">
                    Manage registered Kavya Labs users.
                  </p>

                </div>

                <button
                  onClick={exportUsers}
                  className="rounded-full bg-[#13251c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#253d2f]"
                >
                  Export users
                </button>

              </div>

            </div>

            {/* SEARCH + FILTER */}

            <div className="flex flex-col gap-3 border-b border-[#dfe8dc] p-5 sm:flex-row">

              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="flex-1 rounded-xl border border-[#dfe8dc] bg-[#f8faf7] px-4 py-3 text-sm outline-none transition focus:border-[#8bbd6d]"
              />

              <select
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value)
                }
                className="rounded-xl border border-[#dfe8dc] bg-[#f8faf7] px-4 py-3 text-sm outline-none transition focus:border-[#8bbd6d]"
              >
                <option value="All">
                  All users
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>

            </div>

            {/* TABLE */}

            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px] text-left">

                <thead className="bg-[#f8faf7]">

                  <tr className="text-xs uppercase tracking-[0.12em] text-[#89948d]">

                    <th className="px-7 py-4 font-bold">
                      User
                    </th>

                    <th className="px-7 py-4 font-bold">
                      Email
                    </th>

                    <th className="px-7 py-4 font-bold">
                      Status
                    </th>

                    <th className="px-7 py-4 font-bold">
                      Joined
                    </th>

                    <th className="px-7 py-4 font-bold">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-[#edf1eb]">

                  {filteredUsers.length > 0 ? (

                    filteredUsers.map((item) => (

                      <tr
                        key={item.email}
                        className="hover:bg-[#fbfcfa]"
                      >

                        {/* USER */}

                        <td className="px-7 py-5">

                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf7e8] text-xs font-bold text-[#4f7e35]">
                              {item.name.charAt(0)}
                            </div>

                            <span className="text-sm font-semibold">
                              {item.name}
                            </span>

                          </div>

                        </td>

                        {/* EMAIL */}

                        <td className="px-7 py-5 text-sm text-[#647269]">
                          {item.email}
                        </td>

                        {/* STATUS */}

                        <td className="px-7 py-5">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              item.status === "Active"
                                ? "bg-[#edf7e8] text-[#4f7e35]"
                                : "bg-[#f1f2f1] text-[#718077]"
                            }`}
                          >
                            {item.status}
                          </span>

                        </td>

                        {/* JOINED */}

                        <td className="px-7 py-5 text-sm text-[#647269]">
                          {item.joined}
                        </td>

                        {/* ACTIONS */}

                        <td className="px-7 py-5">

                          <div className="flex items-center gap-4">

                            <button
                              onClick={() =>
                                viewUser(item)
                              }
                              className="text-sm font-bold text-[#5c9f2f] hover:text-[#3f7620]"
                            >
                              View
                            </button>

                            <button
                              onClick={() =>
                                toggleUserStatus(
                                  item.email
                                )
                              }
                              className="text-sm font-bold text-[#647269] hover:text-[#13251c]"
                            >
                              {item.status === "Active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>

                      <td
                        colSpan={5}
                        className="px-7 py-12 text-center text-sm text-[#718077]"
                      >
                        No users found matching your search.
                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </section>

        </section>

      </div>

    </main>
  );
}

/* ====================================================== */
/* STAT CARD */
/* ====================================================== */

function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[#dfe8dc] bg-white p-6">

      <p className="text-sm text-[#718077]">
        {title}
      </p>

      <p className="mt-3 text-4xl font-bold">
        {value}
      </p>

      <p className="mt-2 text-xs font-semibold text-[#5c9f2f]">
        {description}
      </p>

    </div>
  );
}

/* ====================================================== */
/* ACTIVITY BAR */
/* ====================================================== */

function ActivityBar({
  label,
  percentage,
}: {
  label: string;
  percentage: number;
}) {
  return (
    <div className="mt-7">

      <div className="flex justify-between text-sm">

        <span className="text-[#647269]">
          {label}
        </span>

        <span className="font-bold">
          {percentage}%
        </span>

      </div>

      <div className="mt-2 h-2 rounded-full bg-[#edf1eb]">

        <div
          className="h-2 rounded-full bg-[#5c9f2f]"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}
