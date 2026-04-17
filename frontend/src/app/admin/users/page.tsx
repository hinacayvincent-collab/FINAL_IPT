"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { apiFetch, ApiError } from "@/lib/api";
import { AuthUser } from "@/lib/auth";
import { Button, Card, ErrorBox, Input, Label } from "@/components/ui";

type UserRow = AuthUser & { created_at?: string };

export default function AdminUsersPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [users, setUsers] = React.useState<UserRow[]>([]);
  const [q, setQ] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busyId, setBusyId] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) router.replace("/login");
  }, [loading, user, router]);

  const load = React.useCallback(async () => {
    setError(null);
    try {
      const res = await apiFetch<{ users: UserRow[] }>("/api/admin/users");
      setUsers(res.users);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError("Could not load users.");
    }
  }, []);

  React.useEffect(() => {
    if (user?.role === "admin") load();
  }, [user, load]);

  const deactivate = async (id: number) => {
    setBusyId(id);
    setError(null);
    try {
      await apiFetch<{ user: UserRow }>("/api/admin/users/deactivate", {
        method: "POST",
        json: { id },
      });
      await load();
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError("Could not deactivate user.");
    } finally {
      setBusyId(null);
    }
  };

  const filtered = users.filter((u) => {
    const s = `${u.name} ${u.email}`.toLowerCase();
    return s.includes(q.trim().toLowerCase());
  });

  if (loading) return <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</p>;
  if (!user || user.role !== "admin") return null;

  return (
    <div className="grid gap-4">
      <Card title="Admin – Users" description="Manage user accounts and deactivate users.">
        {error && (
          <div className="mb-4">
            <ErrorBox message={error} />
          </div>
        )}

        <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="grid gap-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or email…"
            />
          </div>
          <div className="flex justify-end">
            <Button variant="secondary" onClick={load}>
              Refresh
            </Button>
          </div>
        </div>
      </Card>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="grid grid-cols-[1.2fr_1.4fr_0.6fr_0.8fr] gap-3 border-b border-zinc-200 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div className="text-right">Action</div>
        </div>

        {filtered.map((u) => (
          <div
            key={u.id}
            className="grid grid-cols-[1.2fr_1.4fr_0.6fr_0.8fr] gap-3 px-4 py-3 text-sm border-b border-zinc-100 dark:border-zinc-900"
          >
            <div className="min-w-0">
              <div className="truncate font-medium text-zinc-900 dark:text-zinc-50">{u.name}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {u.active ? "Active" : "Deactivated"}
              </div>
            </div>
            <div className="min-w-0 truncate text-zinc-700 dark:text-zinc-300">{u.email}</div>
            <div className="text-zinc-700 dark:text-zinc-300">{u.role}</div>
            <div className="flex justify-end">
              {u.role === "admin" ? (
                <span className="text-xs text-zinc-500 dark:text-zinc-400">—</span>
              ) : (
                <Button
                  variant="danger"
                  onClick={() => deactivate(u.id)}
                  disabled={!u.active || busyId === u.id}
                  className="h-9 rounded-lg px-3"
                >
                  {busyId === u.id ? "Working…" : u.active ? "Deactivate" : "Deactivated"}
                </Button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="px-4 py-10 text-center text-sm text-zinc-600 dark:text-zinc-400">
            No users found.
          </div>
        )}
      </div>
    </div>
  );
}

