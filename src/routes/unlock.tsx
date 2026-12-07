import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Lock } from "lucide-react";
import { useState, type FormEvent } from "react";

import { siteName } from "@/content/site";
import { unlockSite } from "@/lib/gate.functions";

export const Route = createFileRoute("/unlock")({
  head: () => ({
    meta: [
      { title: `${siteName} — Private portfolio` },
      { name: "description", content: "This portfolio is private. Enter the password to view it." },
      { property: "og:title", content: `${siteName} — Private portfolio` },
      {
        property: "og:description",
        content: "This portfolio is private. Enter the password to view it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Unlock,
});

function Unlock() {
  const router = useRouter();
  const unlock = useServerFn(unlockSite);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("password");
    const password = typeof value === "string" ? value : "";
    setBusy(true);
    setMessage(null);
    try {
      const result = await unlock({ data: { password } });
      if (result.ok) {
        await router.navigate({ to: "/" });
        return;
      }
      setMessage(
        result.reason === "not-set"
          ? "No password has been set up for this portfolio yet."
          : "That password isn't right. Please try again.",
      );
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="w-full max-w-md">
        <div className="flex size-12 items-center justify-center rounded-full border border-brand text-brand">
          <Lock className="size-5" aria-hidden />
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Private portfolio
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          {siteName}
          <span className="text-brand">.</span>
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          This portfolio is protected. Enter the password to view it.
        </p>
        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            aria-describedby={message ? "unlock-message" : undefined}
            className="block w-full rounded-lg border border-input bg-card px-4 py-3 text-base outline-hidden transition-colors focus:border-brand focus:ring-3 focus:ring-ring/30"
          />
          {message && (
            <p id="unlock-message" role="alert" className="text-sm text-destructive">
              {message}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition-opacity disabled:opacity-60"
          >
            {busy ? "Checking…" : "View portfolio"}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>
      </div>
    </main>
  );
}
