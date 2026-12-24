"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, Input, Label } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const identifier = String(form.get("identifier") ?? "").trim();
    const password = String(form.get("password") ?? "");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error?.message || "Invalid email/username or password.");
        return;
      }
      router.push("/saved");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-10rem)] max-w-md items-center justify-center py-6">
      <Card className="w-full shadow-lift">
        <CardHeader>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Orbitory account
          </p>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Sign in
          </h1>
          <CardDescription>
            Sign in to sync company bookmarks, saved comparisons, and dated PDF report snapshots across devices. Browsing companies and downloading reports works without an account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier">Email or username</Label>
              <Input
                id="identifier"
                name="identifier"
                type="text"
                autoComplete="username"
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </div>
            )}
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-3 border-t border-border/60 pt-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">New to Orbitory?</span>
            <Link href="/register" className="font-medium text-primary hover:underline">
              Create free account
            </Link>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Running locally? You can seed a demo account (<code className="rounded bg-muted px-1 py-0.5">pm@orbitory.demo</code>). Public deployments disable the demo login for security.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
