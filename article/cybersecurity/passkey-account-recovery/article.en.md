![A steel vault door with a glowing fingerprint lock, while a burglar walks through an open wooden door beside it](https://media.aamon.cc/images/21de9c78-b757-477c-a35e-f3c171088e43.jpg)

In December 2026, a YouTuber who goes by SpawnPoiint lost a PlayStation account that had both two-factor authentication and a passkey turned on. The thief bought more than 100 games before a frozen bank card ended the spree. By SpawnPoiint's account of a call with Sony, the attacker had given live chat a partial login and one transaction ID. That was enough to change the account's email address.

The attacker left the passkey alone and asked support to go around it. Anyone who can get your account reset can skip your login, however strong it is. So once your passkey is on, spend the next ten minutes on your recovery settings before you add another login step.

## The same trick worked twice in one day

A year earlier, on December 22, 2025, it happened to Nicolas Lellouche, a tech journalist at the French site Numerama who used a passkey for every PlayStation login.

- 14:51: an email says the account's sign-in address has been changed
- 15:02: PayPal reports a €9.99 payment to Sony
- 17:28: Sony support returns the account
- 18:04: the sign-in address is changed again

Getting the account back took Lellouche less than five minutes on the phone once an agent picked up. The agent asked for the PSN username and a transaction number from any old invoice. The thief had both. The number was visible in a screenshot Lellouche had published in April 2023, in an article about Sony's email receipts. The image was later removed, but someone had kept a copy.

![A gloved hand holds up a paper receipt at a service window, with one line circled in orange](https://media.aamon.cc/images/ccc1dd5e-aa6b-441a-abb8-b61481a67a51.jpg)

Readers told Lellouche that support also accepted the last digits of a payment card or a console's serial number, including old ones. That part rests on their reports alone. A later agent did ask harder questions, such as date of birth and the original email address, so the checks appear to depend on who picks up.

How SpawnPoiint's transaction ID got out is still unknown. A Sony representative said it may have come from another support agent and that the company was investigating.

## What a passkey does and doesn't cover

A passkey replaces the password with a key pair. The private half stays in your device or password manager, and it only answers the real site, so there is nothing to type into a fake one. That stops ordinary phishing and password reuse attacks, which is a good reason to turn passkeys on everywhere.

It only covers the sign-in, though. Google's help page spells this out: adding a passkey "doesn't change or remove any authentication or recovery factors currently on your account." At sign-in, "Try another way" still leads back to the older methods. If your recovery phone is a number you gave up two years ago, the passkey does nothing about that.

Office accounts have the same hole. A CISA and FBI advisory on the group called Scattered Spider, updated in July 2025, describes callers posing as employees who persuade IT help desks to reset passwords and move multi-factor authentication to a device the attackers control.

## What a decent recovery check looks like

NIST, the US standards agency, sets rules for this in its digital identity guidelines. For an account protected by two factors, recovery should take one of three things:

- two recovery codes obtained in different ways, such as one you saved and one sent to you
- one recovery code plus a login method already tied to the account
- a repeat of the original identity check

The service must also notify you every time a recovery happens. Emailed codes expire within 24 hours, and texted codes within 10 minutes.

An order number is none of these. It sits in receipts, inboxes and screenshots, and you can't change it after it leaks. NIST wrote the guidelines for US government systems, so Sony isn't bound by them, and they do let a service use its own agent-run method if it documents the risk. You can still measure a service against them.

Stricter checks have a cost. People lose phones, and a rule that stops a thief will also lock out some real owners or make them wait. You don't get a vote on where a company draws that line, but you can limit what a thief has to show its agents.

## Ten minutes of recovery work

Start with your main email account, because most other services send their reset links there.

1. Open its security settings and read the recovery phone and recovery email. Delete any you no longer control. On Google, they are under "Security & sign-in".
2. Give that email account its own passkey, then add a second one on another device or a hardware key. With a spare, losing a phone doesn't send you to support.
3. Save the backup codes for your email account, on paper or in a password manager that doesn't depend on that same email account.
4. Remove stored cards and PayPal from game, shopping and app accounts you rarely use. In both PlayStation cases the thief spent the owner's money.
5. Treat order numbers, invoice numbers and serial numbers like passwords. Crop them out before you post a screenshot, and take down old posts that show them.
6. Set your mail app to alert you when a message says your sign-in email was changed. Lellouche had 11 minutes between that message and the first charge.

![A phone showing a fingerprint, a spare key, and a sheet of codes in an open safe box beside a pair of scissors](https://media.aamon.cc/images/6666946b-fc95-4484-965d-b4b39fb1733c.jpg)

If that message arrives, freeze the card first. Contact support second, and ask the agent to put a note on the account and require more than an order number for any further change. Lellouche's account was taken again 36 minutes after it came back.

These steps won't fix a support desk that hands accounts to strangers. SpawnPoiint says they never shared their purchase records with anyone and still lost the account. Before you put years of purchases into one, look up what the company accepts as proof of ownership.

## Sources

- [PlayStation says support may be leaking PSN account logins, after YouTuber suffers hack (Notebookcheck, December 20, 2026)](https://www.notebookcheck.net/PlayStation-says-support-may-be-leaking-PSN-account-logins-after-YouTuber-suffers-hack.1483877.0.html)
- [Je me suis fait pirater mon compte PlayStation (Numerama, December 23, 2025, in French)](https://www.numerama.com/cyberguerre/2147695-je-me-suis-fait-pirater-mon-compte-playstation-et-jai-decouvert-un-enorme-probleme-de-securite-chez-sony.html)
- [Digital Identity Guidelines, SP 800-63B-4, account recovery section (NIST)](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Sign in with a passkey instead of a password (Google Account Help)](https://support.google.com/accounts/answer/13548313)
- [Scattered Spider advisory AA23-320A (CISA, updated July 29, 2025)](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a)
