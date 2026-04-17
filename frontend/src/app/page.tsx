import Link from "next/link";
import { Card, Container, TextLink } from "@/components/ui";

export default function Home() {
  return (
    <div className="py-6">
      <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-10 shadow-sm dark:border-zinc-800 dark:from-zinc-950 dark:to-black sm:p-14">
        <div className="grid gap-8 sm:grid-cols-[1.2fr_0.8fr] sm:items-center">
          <div className="grid gap-4">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Integrative Programming and Technology — Performance Task
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              User Management System with Admin & Normal User roles.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Register as a normal user, manage your profile, and sign in/out. Admins can view all
              users and deactivate accounts.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white"
              >
                Create account
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                Sign in
              </Link>
              <TextLink href="/profile" className="text-zinc-600 dark:text-zinc-400">
                Go to profile
              </TextLink>
            </div>
          </div>

          <Card title="Included features" description="Matches the required checklist.">
            <ul className="grid gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>• Landing page with login/register access</li>
              <li>• Registration (normal users)</li>
              <li>• Login + logout</li>
              <li>• Profile management (self)</li>
              <li>• Admin: manage all users</li>
              <li>• Admin: deactivate accounts</li>
            </ul>
          </Card>
        </div>
      </div>

      <div className="mt-10">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card title="Normal User" description="Manage your own profile.">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Register, sign in, and update your name/email/password.
              </p>
            </Card>
            <Card title="Admin" description="Manage user accounts.">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                View all users, search, and deactivate accounts.
              </p>
            </Card>
          </div>
        </Container>
      </div>
    </div>
  );
}
