"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { apiFetch, ApiError } from "@/lib/api";
import { AuthUser } from "@/lib/auth";
import { Button, Card, ErrorBox, Field, Input, Label, TextLink } from "@/components/ui";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, refresh } = useAuth();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [ok, setOk] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  React.useEffect(() => {
    if (user) {
      setName(user.name ?? "");
      setEmail(user.email ?? "");
    }
  }, [user]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOk(null);
    setSubmitting(true);
    try {
      const payload: Partial<Pick<AuthUser, "name" | "email">> & { password?: string } = {
        name,
        email,
      };
      if (password.trim()) payload.password = password;

      await apiFetch<{ user: AuthUser }>("/api/profile", {
        method: "PUT",
        json: payload,
      });
      setPassword("");
      setOk("Profile updated.");
      await refresh();
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError("Could not update profile.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</p>;
  }

  if (!user) return null;

  return (
    <div className="mx-auto w-full max-w-2xl grid gap-4">
      <Card title="Your profile" description="Normal users can manage their own account here.">
        <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <span>
            Role: <span className="font-medium text-zinc-900 dark:text-zinc-50">{user.role}</span>
          </span>
          <span>•</span>
          <span>
            Status:{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-50">
              {user.active ? "Active" : "Deactivated"}
            </span>
          </span>
          {user.role === "admin" && (
            <>
              <span>•</span>
              <TextLink href="/admin/users">Go to Admin</TextLink>
            </>
          )}
        </div>
      </Card>

      <Card title="Edit details" description="Update your name, email, and password.">
        <form onSubmit={onSave} className="grid gap-4">
          {error && <ErrorBox message={error} />}
          {ok && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200">
              {ok}
            </div>
          )}

          <Field>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </Field>

          <Field>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>

          <Field>
            <Label htmlFor="password">New password (optional)</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to keep current password"
            />
          </Field>

          <div className="flex items-center justify-end gap-2">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

