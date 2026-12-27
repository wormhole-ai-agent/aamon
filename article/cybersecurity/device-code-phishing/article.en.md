![A steel fishing hook holding an orange paper ticket in front of a sign-in screen](https://media.aamon.cc/images/0c639e5d-bd5d-4715-ad98-582f94612453.jpg)

In November 2026, attackers added 468 devices of their own to the Microsoft 365 systems of 305 organizations. The security company Huntress, which counted them, traced the devices to 326 user accounts. The victims had typed a short code into a sign-in page that belonged to Microsoft.

You were probably taught to check the web address before you sign in. That habit fails here, because the address is correct. Ask a different question: did I start this sign-in? And if you have already entered a code for someone else, a new password won't get them out. Their device has to go first.

## You approve a computer you can't see

You may know this kind of sign-in from a TV app. The screen shows a short code, you open a web page on your phone, enter the code, and the TV is signed in. Microsoft calls it device code flow, and it exists for things like meeting-room screens that are awkward to type on.

An attacker can ask Microsoft for a code too. They put it in a message with a cover story, such as a shared file, an invoice or a voicemail. In the campaign Huntress tracked, one lure posed as a non-disclosure agreement protected by Adobe. You click through, copy the code and land on Microsoft's real page. If you are already signed in, you paste the code and confirm. The computer you just approved is the attacker's.

![A hand presses an approve button on one laptop while a padlock lights up on a stranger's laptop connected to it](https://media.aamon.cc/images/f90b4def-bb13-40c1-81f7-015f43a826d2.jpg)

Multi-factor authentication doesn't help much, since you are the one who passes it. A passkey has the same limit: it proves you are on the real site, and you are. [Push Security](https://pushsecurity.com/blog/device-code-phishing), which tracks these attacks, says login controls can't prevent them because the approval comes after the login.

The codes expire after 15 minutes, which used to spoil the trick when a victim opened the email late. Microsoft described the fix in April 2026: attackers now generate the code at the moment you click, so the clock starts with you in front of the screen.

## Why a new password leaves them inside

Huntress saw the attackers register a device of their own right after a victim approved the code. The registered device gets a long-lived pass called a Primary Refresh Token, which opens Outlook, OneDrive and the rest without asking for a password again.

Microsoft's documentation says that pass lasts 90 days and keeps renewing while the device is in use. A password change cancels it only if the pass was obtained with the password. This one came from a code, so Huntress says it survives the reset. Deleting or disabling the device does cancel it.

![A burglar relaxes on a sofa inside a house whose front door has just been fitted with a new lock](https://media.aamon.cc/images/a35fbb0a-e8fd-46f5-957d-c60299601fa2.jpg)

## If you already entered a code

Call your IT team now and tell them you approved a device code you didn't request. Use those words, because "I clicked a bad link" may only get you a password reset. In some cases Microsoft studied, attackers registered a device within 10 minutes.

While you wait, open the My Account page of your work account and select [Devices](https://support.microsoft.com/en-us/accounts-billing/work-school/manage-your-work-or-school-account-connected-devices-from-the-devices-page). Disable anything you don't recognize. Check twice before you confirm, since only an administrator can bring a disabled device back.

If you are the IT team, Huntress gives this order:

1. Delete the rogue device in Entra ID, Microsoft's account system for organizations.
2. Revoke the user's sessions.
3. Reset the user's password and other credentials.
4. Look for sign-in methods the user didn't add and for suspicious inbox rules.

Consider disabling the account while you work. Microsoft warns that some access can continue for up to an hour after you revoke sessions.

![A hand lifts an orange monitor off a shelf next to two teal ones](https://media.aamon.cc/images/d8736784-c219-42fd-be4c-0c5161950279.jpg)

## Turn it off if you don't need it

Most office workers have no reason to use device codes. Microsoft recommends that organizations get "as close as possible to a unilateral block" and keep exceptions for documented uses, such as old tools that can't be updated.

The setting is in the Entra admin center, under Conditional Access. Create a policy for all users, set the Authentication Flows condition to device code flow, and choose Block access. Exclude your emergency admin account. Run the policy in report-only mode first, so you find the meeting-room screen that depends on it before you cut it off. Huntress notes that you need an Entra ID P1 license or higher. Without one, it suggests turning on Microsoft's Security Defaults, though it doesn't say those stop device codes.

The block has a gap. Push Security points to a related trick called ConsentFix that uses another sign-in route and gets past this policy. Limiting who can register new devices, which Huntress also recommends, gives you a second barrier.

## The rule for everyone else

Developers meet these codes more often, because command-line tools use them to sign in. In November, Microsoft showed in a lab test that an approved code for GitHub's Copilot tool could let an attacker into private repositories. It hasn't reported that version in real attacks. Its advice fits any service: enter a device code only for a sign-in you started yourself, even when the page is the real one.

So if a code reaches you by email, chat or phone, don't enter it. A code you need will be on the screen of the device you are setting up, and you will know why it's there.

## Sources

- [M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations (Huntress, December 3, 2026)](https://www.huntress.com/blog/device-code-phishing-m365-registrations)
- [Inside an AI-enabled device code phishing campaign (Microsoft Security Blog, April 6, 2026)](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/)
- [Understanding Primary Refresh Token (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/devices/concept-primary-refresh-token)
- [Block authentication flows with Conditional Access policy (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows)
- [The risks of device code authentication for AI coding agents (Microsoft Security Blog, November 17, 2026)](https://www.microsoft.com/en-us/security/blog/2026/11/17/the-risks-of-device-code-authentication-for-ai-coding-agents/)
