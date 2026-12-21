"use client";

import { useState } from "react";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

type Status = "idle" | "sending" | "redirecting" | "sent" | "error";

export function LoginForm({ callbackURL }: { callbackURL: string }) {
  const { auth } = useDictionary();
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  async function sendLink(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    try {
      const { error } = await authClient.signIn.magicLink({
        email,
        callbackURL,
        metadata: { locale },
      });
      setStatus(error ? "error" : "sent");
    } catch {
      setStatus("error");
    }
  }

  async function social(provider: "google" | "github") {
    setStatus("redirecting");
    try {
      const { error } = await authClient.signIn.social({
        provider,
        callbackURL,
      });
      setStatus(error ? "error" : "redirecting");
    } catch {
      setStatus("error");
    }
  }

  const busy = status === "sending" || status === "redirecting";

  return (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        size="lg"
        disabled={busy}
        onClick={() => social("google")}
      >
        {auth.google}
      </Button>
      <Button
        variant="outline"
        size="lg"
        disabled={busy}
        onClick={() => social("github")}
      >
        {auth.github}
      </Button>
      <form onSubmit={sendLink} className="flex flex-col gap-2">
        <Input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={auth.email}
          aria-label={auth.email}
        />
        <Button type="submit" size="lg" disabled={busy}>
          {status === "sending" ? auth.sending : auth.sendLink}
        </Button>
      </form>
      {status === "sent" && (
        <p role="status" className="text-muted-foreground text-sm">
          {auth.checkInbox}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-destructive text-sm">
          {auth.failed}
        </p>
      )}
    </div>
  );
}
