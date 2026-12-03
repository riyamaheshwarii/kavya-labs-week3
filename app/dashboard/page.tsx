"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
};

type User = {
  name?: string;
  email?: string;
  image?: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [error, setError] = useState("");

  /*
   * Check authentication
   */
  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!data?.user) {
          router.replace("/login");
          return;
        }

        setUser(data.user);
      } catch (error) {
        console.error("Failed to check session:", error);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, [router]);

    /*
    * Load the user's tasks from localStorage.
    */
    useEffect(() => {
      if (!user?.email) {
        return;
      }

      const storageKey = `taskflow_tasks_${user.email.toLowerCase()}`;
      const savedTasks = localStorage.getItem(storageKey);

      if (savedTasks) {
        try {
          setTasks(JSON.parse(savedTasks));
        } catch (error) {
          console.error("Failed to load tasks:", error);
          setTasks([]);
        }
      }

      setTasksLoaded(true);
    }, [user]);

    /*
    * Save tasks whenever they change,
    * but only after the initial localStorage load is complete.
    */
    useEffect(() => {
      if (!user?.email || !tasksLoaded) {
        return;
      }

      const storageKey = `taskflow_tasks_${user.email.toLowerCase()}`;

      localStorage.setItem(
        storageKey,
        JSON.stringify(tasks)
      );
    }, [tasks, user, tasksLoaded]);

  /*
   * Task statistics
   */
  const totalTasks = tasks.length;

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  const pendingTasks = totalTasks - completedTasks;

  /*
   * Create a new task
   */
  function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = taskTitle.trim();

    if (!trimmedTitle) {
      setError("Please enter a task.");
      return;
    }

    const newTask: Task = {
      id: `${Date.now()}-${Math.random()}`,
      title: trimmedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setTaskTitle("");
    setError("");
  }

  /*
   * Toggle task completion
   */
  function toggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  }

  /*
   * Delete task
   */
  function deleteTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }

  /*
   * Loading screen
   */
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8faf7]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dfe8dc] border-t-[#5c9f2f]" />

          <p className="mt-4 text-sm text-[#647269]">
            Loading TaskFlow...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const firstName =
    user.name?.split(" ")[0] || "there";

  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#13251c]">

      {/* ================================================== */}
      {/* NAVBAR */}
      {/* ================================================== */}

      <nav className="border-b border-[#dfe8dc] bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5c9f2f] text-sm font-bold text-white">
              K
            </div>

            <div>
              <p className="font-bold leading-none">
                Kavya Labs
              </p>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#89948d]">
                TaskFlow
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">
                {user.name || "User"}
              </p>

              <p className="text-xs text-[#718077]">
                {user.email}
              </p>
            </div>

            {user.image ? (
              <img
                src={user.image}
                alt={user.name || "User"}
                className="h-9 w-9 rounded-full"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf7e8] text-sm font-bold text-[#4f7e35]">
                {(user.name || "U").charAt(0)}
              </div>
            )}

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
      {/* MAIN */}
      {/* ================================================== */}

      <section className="mx-auto max-w-7xl px-6 py-10">

        {/* HERO */}

        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5c9f2f]">
              Task Management
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em]">
              Welcome back, {firstName}.
            </h1>

            <p className="mt-3 max-w-2xl text-[#647269]">
              Organize your work, track your progress, and stay on top
              of your tasks.
            </p>

          </div>

          <div className="rounded-full border border-[#dfe8dc] bg-white px-4 py-2 text-xs font-bold text-[#4f7e35]">
            ● {pendingTasks} pending
          </div>

        </div>

        {/* ================================================== */}
        {/* STATS */}
        {/* ================================================== */}

        <div className="mt-8 grid gap-5 sm:grid-cols-3">

          <StatCard
            title="Total Tasks"
            value={totalTasks}
            description="All your tasks"
          />

          <StatCard
            title="Completed"
            value={completedTasks}
            description="Successfully finished"
          />

          <StatCard
            title="Pending"
            value={pendingTasks}
            description="Still to be completed"
          />

        </div>

        {/* ================================================== */}
        {/* CREATE TASK */}
        {/* ================================================== */}

        <section className="mt-6 rounded-[1.5rem] border border-[#dfe8dc] bg-white p-7">

          <div>

            <h2 className="text-xl font-bold">
              Create a task
            </h2>

            <p className="mt-1 text-sm text-[#718077]">
              Add something you want to accomplish.
            </p>

          </div>

          <form
            onSubmit={addTask}
            className="mt-5 flex flex-col gap-3 sm:flex-row"
          >

            <input
              type="text"
              value={taskTitle}
              onChange={(event) =>
                setTaskTitle(event.target.value)
              }
              placeholder="e.g. Complete project documentation"
              className="flex-1 rounded-xl border border-[#dfe8dc] bg-[#f8faf7] px-4 py-3 text-sm outline-none transition focus:border-[#8bbd6d]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#5c9f2f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#3f7620]"
            >
              + Add Task
            </button>

          </form>

          {error && (
            <p className="mt-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

        </section>

        {/* ================================================== */}
        {/* TASK LIST */}
        {/* ================================================== */}

        <section className="mt-6 rounded-[1.5rem] border border-[#dfe8dc] bg-white">

          <div className="border-b border-[#dfe8dc] p-7">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold">
                  My Tasks
                </h2>

                <p className="mt-1 text-sm text-[#718077]">
                  Manage your current tasks and track completion.
                </p>
              </div>

              <span className="rounded-full bg-[#edf7e8] px-3 py-1 text-xs font-bold text-[#4f7e35]">
                {totalTasks} {totalTasks === 1 ? "task" : "tasks"}
              </span>

            </div>

          </div>

          {tasks.length === 0 ? (

            <div className="px-7 py-16 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf7e8] text-2xl">
                ✓
              </div>

              <h3 className="mt-4 font-bold">
                No tasks yet
              </h3>

              <p className="mt-2 text-sm text-[#718077]">
                Create your first task above to get started.
              </p>

            </div>

          ) : (

            <div className="divide-y divide-[#edf1eb]">

              {tasks.map((task) => (

                <div
                  key={task.id}
                  className="flex items-center gap-4 px-7 py-5 transition hover:bg-[#fbfcfa]"
                >

                  {/* CHECKBOX */}

                  <button
                    type="button"
                    onClick={() =>
                      toggleTask(task.id)
                    }
                    aria-label={
                      task.completed
                        ? "Mark task as pending"
                        : "Mark task as completed"
                    }
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      task.completed
                        ? "border-[#5c9f2f] bg-[#5c9f2f] text-white"
                        : "border-[#b8c6b3] bg-white hover:border-[#5c9f2f]"
                    }`}
                  >
                    {task.completed && (
                      <span className="text-xs font-bold">
                        ✓
                      </span>
                    )}
                  </button>

                  {/* TITLE */}

                  <div className="min-w-0 flex-1">

                    <p
                      className={`text-sm font-semibold ${
                        task.completed
                          ? "text-[#89948d] line-through"
                          : "text-[#13251c]"
                      }`}
                    >
                      {task.title}
                    </p>

                    <p className="mt-1 text-xs text-[#89948d]">
                      Created{" "}
                      {new Date(
                        task.createdAt
                      ).toLocaleDateString()}
                    </p>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`hidden rounded-full px-3 py-1 text-xs font-bold sm:inline-block ${
                      task.completed
                        ? "bg-[#edf7e8] text-[#4f7e35]"
                        : "bg-[#f1f2f1] text-[#647269]"
                    }`}
                  >
                    {task.completed
                      ? "Completed"
                      : "Pending"}
                  </span>

                  {/* DELETE */}

                  <button
                    type="button"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                    className="rounded-lg px-3 py-2 text-xs font-bold text-[#a06a6a] transition hover:bg-[#faf0f0] hover:text-[#8b4545]"
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      </section>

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
  value: number;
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