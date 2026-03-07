import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./sign-out-button";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-2xl space-y-8 rounded-xl bg-white p-8 shadow-lg dark:bg-zinc-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Welcome Home
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            You are signed in as{" "}
            <span className="font-medium text-zinc-900 dark:text-white">
              {user.email}
            </span>
          </p>
        </div>

        <div className="rounded-lg bg-zinc-50 p-6 dark:bg-zinc-800">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            User Information
          </h2>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between">
              <dt className="text-zinc-600 dark:text-zinc-400">User ID</dt>
              <dd className="font-mono text-sm text-zinc-900 dark:text-white">
                {user.id}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-600 dark:text-zinc-400">Email</dt>
              <dd className="text-zinc-900 dark:text-white">{user.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-600 dark:text-zinc-400">Created At</dt>
              <dd className="text-zinc-900 dark:text-white">
                {new Date(user.created_at).toLocaleDateString()}
              </dd>
            </div>
          </dl>
        </div>

        <SignOutButton />
      </div>
    </div>
  );
}
