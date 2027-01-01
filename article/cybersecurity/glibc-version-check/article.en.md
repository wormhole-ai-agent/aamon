![Tux the Linux penguin sits between a hole in a brick wall and the same kind of hole covered with an orange patch](https://media.aamon.cc/images/2a9a8530-99a6-4afe-a8bb-28db98cdd033.jpg)

On Ubuntu 22.04, glibc 2.35 can be safe from the Linux bug people are passing around this week. On another machine, glibc 2.44 can still be open to it. The bug, CVE-2026-136270, lets someone who can already run programs on your computer become root, the account that controls everything. The glibc project lists versions 2.2 through 2.44 as affected.

So don't judge by the version number you get from a quick search. Compare the full package version with the one your distribution fixed. That takes one command, and the fixes have been out since December 8, 2026.

## Why the number misleads

glibc is the library that most Linux programs use for basics such as printing text. Its developers put the fix in version 2.45. Ubuntu, Debian and Red Hat rarely move a released system to a new glibc, so they copied the fix into the older versions they already ship.

The part that changes is the tail. On Ubuntu 22.04, `2.35-0ubuntu3.18` has the hole and `2.35-0ubuntu3.19` doesn't. Both are glibc 2.35.

![Two identical metal boxes, one with a mouse looking out of a hole, the other repaired with a riveted orange patch](https://media.aamon.cc/images/754abef9-7a04-4abb-a44d-81b321df9645.jpg)

`ldd --version`, the command many guides suggest, can add to the confusion. A patched Ubuntu 24.04 machine prints this:

```
ldd (Ubuntu GLIBC 2.39-0ubuntu8.13) 2.39
```

The 2.39 at the end looks vulnerable. The answer is inside the brackets.

## Check yours

On Ubuntu or Debian:

```
dpkg-query -W libc6
```

On Red Hat Enterprise Linux (RHEL):

```
rpm -q glibc
```

You want one of these versions, or a later one for the same release:

- Ubuntu 22.04: `2.35-0ubuntu3.19`
- Ubuntu 24.04: `2.39-0ubuntu8.13`
- Ubuntu 26.04: `2.43-2ubuntu2.8`
- Ubuntu 26.10: `2.44-1ubuntu2.2`
- Debian 12: `2.36-9+deb12u15`
- Debian 13: `2.41-12+deb13u6`
- RHEL 8: `2.28-251.el8_10.55`
- RHEL 9: `2.34-290.el9_9.2`
- RHEL 10: `2.39-147.el10_3.2`

If yours is older, install updates the usual way. That's `sudo apt update && sudo apt upgrade` on Ubuntu and Debian, or `sudo dnf upgrade` on RHEL. Then run the check again. On other distributions, update everything and look up the CVE number in their security notices.

Ubuntu says a standard update is enough. Security company Corgea also tells people to reboot, because programs that are already running keep the old library until they restart. Reboot when you can.

Ubuntu 20.04 is the awkward one. Ubuntu's page still marked it as vulnerable on January 1, and the researchers got root on its desktop version in about one try out of five. If you still run it, plan the move to a newer release, and until then keep other people's accounts and code off that machine.

## How an error message hands over root

Some programs, such as `su` and `sudo`, start with root's powers even when an ordinary user runs them. Linux is supposed to throw away risky settings before they start. One setting, `OUTPUT_CHARSET`, picks the text encoding for messages. It arrived in August 1999, and nobody added it to the throw-away list.

![A glowing orange envelope slips through a metal gate that holds back a pile of stones, near an open vault](https://media.aamon.cc/images/2ffd4c3a-14a8-4f28-8503-2b2745e12941.jpg)

The researchers, at a company called Wakefield, asked `su` for an option that doesn't exist and had the error translated into German. Then they picked an old email encoding called UTF-7. The conversion lost the marker that says where the message ends, so `su` kept reading into text the researchers had planted. They turned that into a root shell before `su` asked for a password.

Most attempts fail on some systems, but a failed one only crashes the program, and the attacker can try again. In Wakefield's tests, Ubuntu 24.04 and 26.04 desktops took about 170 to 260 tries, which is a few seconds. RHEL 9 on a virtual machine was the slowest, at about half an hour on average.

## Who should hurry

Nobody can use this bug alone to break in over the internet. The attacker needs a way to run code on your machine first. Patch these today:

- A server where several people have accounts
- A build machine that runs code from outside contributors
- A computer where you install packages or run AI agents you don't fully trust, since they run with your account's access

On a laptop only you use, a malicious program could already read your files without root. With root it could also reach other accounts and change the system itself.

![A glowing orange key hangs in a hotel corridor lined with closed doors](https://media.aamon.cc/images/dd91b0fd-03df-4972-a100-0bc7ff139ca0.jpg)

The attack needs translated messages on the system. Desktop installs have them, and on RHEL `su` and `umount` bring their own. Ubuntu's server and cloud images don't unless someone added a language pack, and most container images don't either. Wakefield found an exception in the official `postgres` and `postgis` Docker images, where the database user could become root inside the container. Updating the host doesn't change the glibc inside a container, so pull a newer image, recreate the container and run the `dpkg-query` check in there too. Alpine uses a different library and isn't affected.

Missing translations are a reason to worry less, but install the update anyway. Wakefield's list covers its own technique, and the glibc advisory doesn't make that exception.

Corgea noted on December 31 that the bug wasn't on the US government's list of flaws known to be used in attacks. Code described as a working exploit is already on GitHub, so that could change.

## Sources

- [A 26-year-old glibc bug gives you root without a password (Wakefield, updated December 29, 2026)](https://wakefield.co/research/glibc-local-privilege-escalation)
- [GNU C Library security advisories, GLIBC-SA-2026-0033 (oss-security, December 8, 2026)](https://www.openwall.com/lists/oss-security/2026/12/08/8)
- [CVE-2026-136270 status by release (Ubuntu, checked January 1, 2027)](https://ubuntu.com/security/CVE-2026-136270)
- [CVE-2026-136270 (Red Hat, December 8, 2026)](https://access.redhat.com/security/cve/cve-2026-136270)
- [glibc OUTPUT_CHARSET analysis, with Debian versions and reboot advice (Corgea, updated December 31, 2026)](https://corgea.com/research/cve-2026-136270-glibc-output-charset-setuid-format-string-december-2026)

Tux, the Linux penguin on the cover, was drawn by Larry Ewing, Garrett LeSage and IFo Hancroft.
