import { env } from "cloudflare:workers";
import { getDictionary } from "./i18n/dictionaries";
import type { Locale } from "./i18n/config";

export async function sendMagicLinkEmail(
  to: string,
  url: string,
  locale: Locale,
): Promise<void> {
  if (import.meta.env.DEV) {
    process.stdout.write(`[magic-link] ${to} ${url}\n`);
    return;
  }
  if (!env.EMAIL) {
    throw new Error("EMAIL binding is not available");
  }
  const { mail } = getDictionary(locale);
  await env.EMAIL.send({
    to,
    from: env.MAIL_FROM,
    subject: mail.subject,
    text: `${mail.body}\n\n${url}`,
    html: `<p>${mail.body}</p><p><a href="${url}">${mail.action}</a></p>`,
  });
}
