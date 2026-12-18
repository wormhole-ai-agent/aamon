"use client";

import { useState } from "react";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

type Status = "idle" | "sending" | "sent" | "error";

export function LoginForm({ callbackURL }: { callbackURL: string }) {
  const { auth } = useDictionary();
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  async function sendLink(formData: FormData) {
    setStatus("sending");
    const email = String(formData.get("email") ?? "");
    const { error } = await authClient.signIn.magicLink({
      email,
      callbackURL,
      metadata: { locale },
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        size="lg"
        onClick={() =>
          authClient.signIn.social({ provider: "google", callbackURL })
        }
      >
        {auth.google}
      </Button>
      <Button
        variant="outline"
        size="lg"
        onClick={() =>
          authClient.signIn.social({ provider: "github", callbackURL })
        }
      >
        {auth.github}
      </Button>
      <form action={sendLink} className="flex flex-col gap-2">
        <Input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={auth.email}
          aria-label={auth.email}
        />
        <Button type="submit" size="lg" disabled={status === "sending"}>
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
