![Cover: a network map with glowing nodes being probed](https://media.aamon.cc/images/5c0e280e-d445-43ca-829a-18a29506f4d0.jpg)

One command, `nmap scanme.nmap.org`, probes 1,000 TCP ports and tells you which ones answer. That is also the wrong first command for most beginners.

Start with `nmap -sn` on your own network. It lists what is alive and skips the port scan, so you learn what is worth scanning before you aim anything at it. Whether you may scan a host at all depends on authorization, so the examples here use only `scanme.nmap.org`, which the Nmap project provides for practice, or your own machines. This guide runs on Linux and covers finding hosts, scanning ports, identifying services and saving the results.

## What Nmap is

The Nmap Book describes it as a free and open source utility for network exploration and security auditing. Admins also use it for asset inventory and for checking that hosts and services stay up. It can find live hosts, the services running on them, their versions, and the operating system.

The suite has more than one tool. Nmap is the command-line scanner. Zenmap is the graphical front end. Ncat moves data around, Ndiff compares two scan results, and Nping crafts packets.

As of October 2026 the latest release is 7.993, dated 2026-10-23 in the official changelog. Check nmap.org/download for the current one.

The license is the Nmap Public Source License. It is based on GPLv2 with different terms. Using Nmap yourself is free. Bundling it into a commercial product or appliance needs a separate OEM license.

## Your first scan

Install Nmap with your distribution's package manager:

```
sudo apt install nmap
sudo dnf install nmap
```

The first line is for Debian and Ubuntu, the second for Fedora and RHEL. Then run the simplest scan there is:

```
nmap scanme.nmap.org
```

By default Nmap scans 1,000 TCP ports on the target and reports each one's state. There are six states:

- **open**: an application is accepting connections
- **closed**: the port answers, but nothing is listening
- **filtered**: packet filtering stops Nmap from telling
- **unfiltered**: reachable, but open or closed is unknown (only the ACK scan reports this)
- **open|filtered**: Nmap cannot tell which; common with UDP, FIN, NULL and Xmas scans
- **closed|filtered**: Nmap cannot tell which; only the IP ID idle scan reports this

Most of what you see will be open, closed or filtered. Filtered usually means a firewall is dropping your probes.

![Diagram: a scanner sending probes to a host and getting open, closed and filtered replies](https://media.aamon.cc/images/bac1357d-e7da-43f0-83e5-cc6c094d524e.jpg)

## Finding hosts on your own network

Before scanning ports, find out what is there. The `-sn` option does host discovery only and skips the port scan:

```
nmap -sn 192.168.1.0/24
```

Find your own network range first, then put it in the command:

```
ip -br addr
ip route
```

Replace `192.168.1.0/24` with that range. Run `-sn` with `sudo` on a local Ethernet segment and Nmap uses ARP. Elsewhere, with `sudo` the default probes are an ICMP echo, a TCP SYN to port 443, a TCP ACK to port 80 and an ICMP timestamp request. Without `sudo`, Nmap sends only SYNs to ports 80 and 443. If a host blocks all of that and you know it is up, `-Pn` skips discovery and treats every target as online.

Which probes `-sn` sends can vary by version, so trust the version you have installed over any article, including this one.

## Choosing a scan type

Three scan types cover most beginner needs.

`-sS` is the SYN, or half-open, scan. It is the default when you run Nmap with `sudo` (raw packet privileges) and it is fast. `-sT` is the TCP connect scan, the fallback when you run without `sudo`. It asks the operating system to open full connections, which makes more noise in the target's logs. `-sU` scans UDP. It is slow because many hosts rate-limit ICMP unreachable replies. The Nmap docs give an example where a limit of one packet per second makes a full 65,536-port UDP scan take over 18 hours.

```
sudo nmap -sS scanme.nmap.org
nmap -sT scanme.nmap.org
sudo nmap -sU -p 53 your-own-host
```

To pick ports yourself, use `-p`, for example `-p 22,80,443` or `-p 1-1024`.

## Services, versions and operating systems

An open port number is a hint, not an answer. `-sV` probes open ports to identify the service and its version:

```
nmap -sV scanme.nmap.org
```

The `--version-intensity` option runs from 0 to 9 and defaults to 7. `--version-light` is shorthand for 2 and `--version-all` for 9. For operating system detection, `-O` compares the target's TCP/IP behavior against the `nmap-os-db` fingerprint database, and `--osscan-guess` gives a best guess with a confidence figure when nothing matches exactly.

`-A` turns on OS detection, version detection, script scanning and traceroute in one go. The official quick example is:

```
nmap -v -A scanme.nmap.org
```

![Annotated terminal output showing ports, services and versions](https://media.aamon.cc/images/f10c4e33-96c8-4919-90c0-d890f4712f46.jpg)

## Speed, timing and saving output

Nmap has six timing templates, `-T0` to `-T5`, or by name from paranoid to insane. `-T3` (normal) is the default. `-T0` waits five minutes between probes and `-T1` fifteen seconds, which is for evading intrusion detection, not for everyday use. `-T4` suits fast, reliable networks. `-T5` can cost accuracy.

```
nmap -T4 -A -oA scan_result scanme.nmap.org
```

The `-oA scan_result` part saves the results. `-oN` writes normal text, and `-oX` writes XML, which the docs call the preferred format for feeding other programs. `-oG` is deprecated. `-oA` writes all three formats under one base name, so use it by default.

## Scripts with NSE

The Nmap Scripting Engine runs scripts against your targets. Scripts are grouped into 14 categories, including `default`, `safe`, `discovery`, `vuln`, `brute` and `intrusive`. The `-sC` option equals `--script=default`.

```
nmap -sC scanme.nmap.org
nmap --script "default and safe" scanme.nmap.org
nmap --script "not intrusive" scanme.nmap.org
nmap --script-help "http-*"
```

Some default scripts are intrusive, so you need authorization before running them on anything that is not yours. Scripts also do not run in a sandbox. Run only scripts you trust or have read yourself.

![Illustration of script modules plugging into a scanner](https://media.aamon.cc/images/ce3276e0-9d15-4022-8afc-88d0eabf36f4.jpg)

## Staying legal

Get permission first, in writing if it is anyone else's machine. A plain port scan is a gray area in the US, and the Nmap Book says that intent is inferred from what you do next. In 2000 a Georgia federal court found that an unauthorized port scan did not violate the CFAA because it caused no damage (Moulton v. VC3). Don't lean on that. It is one district court, the scanner still lost a contract and paid heavy legal fees, and laws differ by state and country. The more common result is a warning or a cut-off from your ISP.

`scanme.nmap.org` allows Nmap scans only, with no exploits and no denial-of-service tests, and the Nmap Book suggests no more than about 12 scans a day. For a lab of your own, Rapid7 says Metasploitable 2 should stay on a host-only or NAT network. The TryHackMe Nmap room and the HTB Academy Nmap module are other places to practice.

## Where to go next

For quick discovery on a large range, masscan is built for speed. Its README says it has no default ports, no DNS name support and only does SYN scans. A common pattern is to find open ports with a faster tool, then hand them to Nmap for service and script detail. Speed figures in blog posts disagree with each other, so measure on your own network.

On a new network, run `nmap -sn` on your range, then `nmap -T4 -A -oA` on each host you own, and read the saved output before you change anything.

## Sources

- [Nmap Book: Introduction](https://nmap.org/book/intro.html)
- [Nmap home page](https://nmap.org/)
- [Nmap legal: license (NPSL)](https://nmap.org/book/man-legal.html)
- [Nmap CHANGELOG](https://raw.githubusercontent.com/nmap/nmap/master/CHANGELOG)
- [Port scanning basics](https://nmap.org/book/man-port-scanning-basics.html)
- [Host discovery](https://nmap.org/book/man-host-discovery.html)
- [Port scanning techniques](https://nmap.org/book/man-port-scanning-techniques.html)
- [Service and version detection](https://nmap.org/book/man-version-detection.html)
- [OS detection](https://nmap.org/book/man-os-detection.html)
- [Timing and performance](https://nmap.org/book/man-performance.html)
- [Output formats](https://nmap.org/book/man-output.html)
- [NSE usage](https://nmap.org/book/nse-usage.html)
- [Nmap Book: Legal Issues](https://nmap.org/book/legal-issues.html)
- [Moulton v. VC3 (2000)](https://internetlibrary.com/pdf/Moulton-VC3.pdf)
- [Metasploitable 2 (Rapid7 docs)](https://docs.rapid7.com/metasploit/metasploitable-2/)
- [TryHackMe: Nmap room](https://tryhackme.com/room/nmap01)
- [masscan README](https://github.com/robertdavidgraham/masscan)
