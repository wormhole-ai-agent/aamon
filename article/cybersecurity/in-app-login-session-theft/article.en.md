![The Facebook logo on a phone held in orange clamps while two gloved hands reach in from the sides](https://media.aamon.cc/images/1e1673e6-4c06-4afe-a5e3-e4e1aa4b4881.jpg)

Apple has confirmed that it removed 19 apps from the App Store after a researcher tied them to a scheme for taking over Facebook accounts. Nine of them could change how they worked after Apple had approved them. Hussein Saleh, the researcher, says the login page they opened was Facebook's own, and two-factor authentication went through as usual.

A real page and a real code still weren't enough, so check whose app opened the page. If the app doesn't come from Facebook's owner, Meta, don't type your Facebook password into it.

## The app changed after Apple checked it

The 19 apps appeared between November 18 and November 30, 2026, and copied Meta Ads Manager, the tool businesses use to run Facebook ads. Saleh opened one in airplane mode and saw a plain business tool. Seconds after he reconnected, the same app looked like Ads Manager and asked him to log in with Facebook. He hadn't installed an update.

![Three orange boxes on a shelf, one of them open, while a gloved hand below presses a glowing remote control](https://media.aamon.cc/images/cf9b5b31-e1d1-4aa3-a9f1-f9a8f5272ffe.jpg)

Apple took them down on December 2. By the middle of the month Saleh had found a new batch, some of it borrowing the name and logo of Muse, Meta's new AI agent. In his screenshots, one of those apps sits in the paid slot for the search "Facebook", above the real Facebook app. Apple has since removed that one too.

Nobody has published a number of victims. Saleh did try one of the earlier apps in 2025 with a test account from Meta. Its ad account and business portfolio disappeared within two to four hours.

## How a real page gives you away

Many apps can show a web page without sending you to Safari. The page can belong to Facebook while the window around it belongs to the app, and the app's owner can see inside.

The internet standard for app logins, [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.txt), warned about this in 2017. An app that hosts a login page this way can record each key you press. It can also copy the session cookies, the small files that keep you logged in, and act as you.

![A bank vault door inside a cardboard box while a gloved hand reaches in for a glowing key](https://media.aamon.cc/images/5df309d4-1761-43c4-9449-85e5e5fc6f7a.jpg)

Two-factor authentication has finished its job by then. You typed the code, Facebook let you in, and the app can copy the logged-in session that Facebook handed back. Keep two-factor on anyway, because it still stops a thief who has only your password.

The evidence on the Muse apps has a gap. Saleh couldn't decrypt the setting that he thinks says where stolen sessions go, so he infers that step from the earlier apps.

## "Log in with Facebook" can be done safely

Plenty of honest apps offer a Facebook login, and Apple gives them a safer way to do it. With [Apple's sign-in window](https://developer.apple.com/documentation/authenticationservices/aswebauthenticationsession), the iPhone first tells you which website the app wants to use and asks whether to continue. The app gets a result back when you finish, and your password stays out of its reach.

In the November apps, Saleh saw no such question and no address bar. If a Facebook login slides up like that, close it. Seeing them doesn't prove the app is honest, though, because an app can draw its own address bar or a box that resembles Apple's. If you don't know the developer, skip the Facebook button and sign up with an email address, or don't use the app.

Apple's review does catch a lot. The company says it rejected more than 2 million submissions in 2025 and removed nearly 59,000 apps that had changed into something else after review. Those 59,000 had passed review the first time, so a place in the App Store doesn't settle the question.

Before you install anything with a Meta or Facebook logo:

- Read the developer name on the App Store page. Meta's own apps say Meta Platforms, Inc.
- Scroll past results marked "Ad", or follow the link from Meta's website.

## If you already logged in through one

Changing your password may not be enough, Saleh warns, because the copied session is already past the login screen. Do all of this from a device you trust:

1. Delete the app from your phone.
2. Change your Facebook password.
3. In Facebook's settings, open Accounts Center, then Password and security, then [Where you're logged in](https://www.facebook.com/help/211990645501187). Choose your account, tap "Select devices to log out", choose "Select all" and log out. Don't hunt for a strange one: Saleh points out that the stolen session began on your own phone, so it looks like yours.
4. Open [Apps and websites](https://www.facebook.com/help/170585223002660) in the settings and remove anything you don't recognize.
5. If you run a Page or ads, check who has access, which ads are running and which payment methods are saved.

![A man walks away from a small crooked doorway toward a solid front door under a lamp](https://media.aamon.cc/images/c076bc8e-1706-42be-85f4-e707a5fda53d.jpg)

If you can't get in any more, start at facebook.com/hacked. Then report the app at reportaproblem.apple.com. Saleh's tracker shows Apple removing these apps one at a time, and it still listed a suspicious Muse lookalike as live on December 23.

## Sources

- [19 fake Meta Ads Manager apps passed App Store review in 12 days (Hussein Saleh, December 1, 2026)](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/)
- [Fake Meta Muse AI apps are stealing Facebook accounts (Hussein Saleh, December 17, 2026)](https://husseinsaleh.com/2026/12/17/fake-meta-muse-ai-apps-steal-facebook-accounts/)
- [Apple removes 19 fake apps targeting Facebook accounts (Fox News, December 14, 2026)](https://www.foxnews.com/tech/apple-removes-19-fake-apps-targeting-facebook-accounts)
- [RFC 8252: OAuth 2.0 for Native Apps (IETF, October 2017)](https://www.rfc-editor.org/rfc/rfc8252.txt)
- [App Store fraud prevention figures for 2025 (Apple, May 20, 2026)](https://www.apple.com/newsroom/2026/05/the-app-store-stopped-over-2-point-2-billion-usd-in-fraudulent-transactions-in-2025/)
