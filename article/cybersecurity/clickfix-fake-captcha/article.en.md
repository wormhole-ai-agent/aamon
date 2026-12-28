![A giant ticked checkbox sitting in the jaws of a steel bear trap](https://media.aamon.cc/images/5d7277ce-e014-4d78-a11e-3d77a2682167.jpg)

Press Windows and R. Press Ctrl and V. Press Enter. A website tells you these three steps will prove you're human, and between February and early May 2026 Microsoft saw commands like this run on more than 1.1 million devices.

Security people call the trick ClickFix. You can skip learning what the fake pages look like, because one rule covers them: if a web page wants you to paste a command to prove you're human, it's an attack. And if you've already done it, pick up a different device and sign out of your accounts before you start cleaning the computer.

## What the three steps do

The first shortcut opens the Run box, a small Windows window that starts programs. The second pastes a command the page put on your clipboard while you were reading. Enter runs it.

You started the program yourself, so you never saw a strange download that might have made you stop. On a Mac, the page sends you to Terminal instead.

![A hand presses large blank keys with a glowing orange fuse running out from under them](https://media.aamon.cc/images/873e2677-df30-40d3-91e3-3943b6f7d55e.jpg)

On December 8, Microsoft described a recent case. People looking up cryptocurrency prices landed on a hacked website, which showed them a fake reCAPTCHA. The pasted command added a browser extension called PDF Viewer, which couldn't open a PDF. It could read cookies, up to 5,000 history entries and whatever was typed into forms, and it could take pictures of the open tab.

The attackers also installed OpenCode, a legitimate AI coding agent, and gave it instructions to copy the cookie files from Chrome and Edge. Microsoft didn't say how many people were hit.

## Judge what it asks for

A copied logo looks the same as the real one, and in this case the site itself was real. Looking for spelling mistakes won't help you much.

The request is easier to judge. A real CAPTCHA happens inside the browser: you tick a box or pick out the traffic lights. The [US Federal Trade Commission](https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam) says real ones won't ask you to run commands on your device, and Microsoft says the same. Close the tab. If you only copied the command and never ran it, copy some ordinary text over it and carry on.

Your computer may not step in. Recent versions of macOS can show a "Possible malware, Paste blocked" alert, but Apple says it appears if you don't regularly use Terminal, and there is a Paste Anyway button. Scammers can tell you to click that too.

## Real software asks you to paste commands too

Developers will object to a blanket "never paste", and they have a point. [Homebrew](https://brew.sh/), a popular Mac tool, tells you to install it by pasting a line into Terminal. So does [Claude Code](https://code.claude.com/docs/en/terminal-guide).

The difference is who started it. You went looking for Homebrew because you wanted to install something. Nobody visits a price chart to install software, so a command that turns up there has no reason to exist.

Even when you do want the tool, check how you reached the page. [Push Security](https://pushsecurity.com/blog/installfix) found copies of the Claude Code install page promoted through Google ads, with the command swapped for a malicious one. Skip the sponsored results and type the address, or follow a link from the project's own documentation.

## Why cleaning the computer isn't enough

When you sign in, the site gives your browser a cookie so it doesn't have to ask for your password on each page. A thief who copies that cookie can use your account as if they had just signed in.

Google's Chrome team spelled out the consequences in 2024. The theft happens after login, so it gets around two-factor authentication. The stolen cookies also "continue to work even after the malware is detected and removed."

![A broom sweeps a bug out of a laptop while a thief leaves through the door with a glowing pass](https://media.aamon.cc/images/298c7ca1-b2e5-46ba-af40-b79a95f228e8.jpg)

The malware may also be harder to remove than it looks. In the December case, a scheduled task ran every hour and repaired the extension. Microsoft says you have to delete the extension, the AI task runner and the scheduled task.

## If you already pressed Enter

Official advice differs on the order. The FTC puts a security scan before the password change; [Germany's cybersecurity agency](https://www.bsi.bund.de/EN/Themen/Verbraucherinnen-und-Verbraucher/Cyber-Sicherheitslage/Methoden-der-Cyber-Kriminalitaet/Botnetze/Steckbriefe-aktueller-Botnetze/Steckbriefe/StealC/StealC.html) puts passwords first. This order puts the accounts first, because a thief can use them while your scan is still running:

1. Disconnect the computer from the internet. Turn off Wi-Fi or pull the cable.
2. On your phone or another computer, change the password for your main email account, then for your bank and anything else that holds money.
3. On that same device, sign out of all other sessions. For Google, open Security & sign-in, then [Manage all devices](https://support.google.com/accounts/answer/3067630?hl=en). For a personal Microsoft account, use Sign out everywhere under Additional security options.
4. Back up your documents, then reset or reinstall the computer. Don't sign in to anything on it until that's done.

![A person at a table uses a phone and leaves the laptop alone](https://media.aamon.cc/images/1dba372c-bfdf-4475-ab6c-31d53fd228c8.jpg)

Step 3 isn't instant everywhere. Microsoft says signing out can take up to 24 hours, so do it early and watch for payments or messages you didn't send. If it's a work computer, call IT before step 1 and say, "I pasted a command from a website and ran it."

The command may have failed, and then a reset is more work than you needed. You can't tell from looking at the screen, though, and a scan that finds nothing doesn't prove the computer is clean.

## Sources

- [ClickFix campaign targets crypto users with AI coding agent (Microsoft Security Blog, December 8, 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [Microsoft Digital Defense Report 2026 (Microsoft, October 2026)](https://www.microsoft.com/en-us/security/security-insider/threat-landscape/2026-digital-defense-report)
- [If your Mac blocks a Terminal command paste or script (Apple Support, June 15, 2026)](https://support.apple.com/en-us/127377)
- [Fighting cookie theft using device bound sessions (Chromium Blog, April 2, 2024)](https://blog.chromium.org/2024/04/fighting-cookie-theft-using-device.html)
- [How to sign out of your Microsoft account everywhere (Microsoft Support)](https://support.microsoft.com/en-gb/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere)
