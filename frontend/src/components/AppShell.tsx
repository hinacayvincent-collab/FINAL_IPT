"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { useAuth } from "@/components/AuthProvider";
import { Button, Container } from "@/components/ui";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={[
        "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50"
          : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const onLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/50">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="text-sm font-semibold tracking-tight">
              FINAL IPT
            </Link>

            <nav className="hidden items-center gap-1 sm:flex">
              <NavLink href="/">Home</NavLink>
              {user && <NavLink href="/profile">Profile</NavLink>}
              {user?.role === "admin" && <NavLink href="/admin/users">Admin</NavLink>}
            </nav>

            <div className="flex items-center gap-2">
              {loading ? (
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Loading…</span>
              ) : user ? (
                <>
                  <span className="hidden text-sm text-zinc-600 dark:text-zinc-400 sm:inline">
                    {user.email}
                  </span>
                  <Button variant="secondary" onClick={onLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900 sm:inline"
                  >
                    Login
                  </Link>
                  <Link href="/register">
                    <Button>Register</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </Container>
      </header>

      <main className="flex-1 py-10">
        <Container>{children}</Container>
      </main>

      <footer className="border-t border-zinc-200 py-8 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Built with Next.js + Laravel.</span>
            <span className="text-xs">Admin features require an admin account.</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}

