![Cover: probe beams stopping at a glowing firewall wall](https://media.aamon.cc/images/d23af058-ac3f-4da8-abda-400deeb52fd9.jpg)

Run `nmap -sS -T4 scanme.nmap.org` and the Nmap Book's own copy of that scan reports 994 filtered ports. Run `nmap -sA -T4` on the same host and it reports 994 filtered again, plus six ports marked unfiltered. Same target, same firewall, two readings. Comparing them tells you more than any stealth flag.

When a scan comes back as a wall of filtered, the tempting move is to pile on evasion options like fragments, decoys and spoofed source ports. Read the firewall first. `--reason`, `--packet-trace` and an ACK scan show what the firewall is doing, and the Nmap Book says that most evasion techniques only work against poorly configured networks. This is part two of the Nmap series. Part one covers installing Nmap, port states and the legal line, and the same line applies here. Scan `scanme.nmap.org` (about a dozen scans a day at most) or machines you own, and get written permission for anything else.

## What filtered means

Nmap calls a port filtered when packet filtering stops its probes from reaching the port, so it cannot say whether the port is open. A SYN probe with no answer after retries gets that label, and so does one that draws an ICMP unreachable reply.

Two options show the cause. `--reason` adds a column to the results that says why each port got its state. `--packet-trace` prints every packet Nmap sends and receives, so use it on a few ports:

```
nmap -d --packet-trace -p22,113,139 scanme.nmap.org
```

The Nmap Book shows this output for that command:

```
SENT (0.1340s) TCP krad:63517 > scanme:113 S iplen=40 seq=10438635
RCVD (0.1460s) TCP scanme:113 > krad:63517 RA iplen=40 seq=0 ack=10438636
RCVD (0.1510s) TCP scanme:22 > krad:63517 SA iplen=44 seq=75897108 ack=10438636
SENT (1.2550s) TCP krad:63518 > scanme:139 S iplen=40 seq=10373098 win=3072
```

Port 113 answered with RST/ACK, so it is closed. Port 22 answered with SYN/ACK, so it is open. Port 139 never answered, and Nmap sent a second SYN about a second later before it gave up and marked the port filtered.

![Diagram: a scanner's beams meeting open, closed and filtered replies](https://media.aamon.cc/images/0b10960e-f0be-4201-877a-56af7fb52749.jpg)

## Reading the firewall with an ACK scan

An ACK scan sends packets with only the ACK flag set. It never reports open ports. A port that answers with RST is unfiltered, which means reachable but unknown. No answer, or an ICMP error, means filtered. Compare `-sS` with `-sA` on one target and you learn the rule set.

```
nmap -sS -T4 scanme.nmap.org
nmap -sA -T4 scanme.nmap.org
```

A stateful firewall drops an ACK that belongs to no connection. In the book's `scanme` run, nearly everything stays filtered under both scans, and only the six ports with their own allow rules (22, 25, 53, 70, 80 and 113) show up as unfiltered. The book ties this to an iptables rule that accepts established and related traffic.

A stateless filter looks different. In the book's second example, a host called `para`, `-sS` on ports 1 to 100 shows 98 filtered, while `-sA` shows all 100 unfiltered. Many ports unfiltered under `-sA` while `-sS` shows them filtered points to a stateless rule set. The ACK scan finished in 0.70 seconds against 3.81 for the SYN scan, since it had no timeouts to wait out.

![Diagram: a stateful gate checking packets against a stateless gate waving them through](https://media.aamon.cc/images/08e3f1ea-ec9b-4d8b-b057-09633ec63942.jpg)

## FIN, NULL and Xmas scans

`-sF`, `-sN` and `-sX` send odd flag combinations. RFC 793, from 1981, says an open port should ignore them and a closed port should answer with RST. No answer is therefore reported as open|filtered. Windows, many Cisco devices and IBM OS/400 do not follow the RFC and send RST whatever the port state, so every port looks closed.

These scans can slip past a stateless filter that only blocks SYN-without-ACK packets. Against a modern stateful firewall, the Nmap Book says a FIN scan should not produce any extra information.

`--scanflags` lets you build your own flag combination, and you pair it with a base scan type that decides how replies are read. The book notes the results seldom differ from the standard FIN, NULL and Xmas scans.

## The evasion options

The options below come from the Nmap Book's firewall and IDS chapter. Its summary is that there is no magic bullet, most techniques only work on poorly configured networks, and each one has a low chance of success. Read the limits before the syntax.

- `-f` splits the TCP header into 8-byte fragments (use it twice for 16 bytes), and `--mtu` sets the size in multiples of 8. It works only with raw-packet features, so it does nothing for `-sV` or NSE, and a filter that queues and reassembles all fragments stops it.
- `-D RND:5` mixes random decoy addresses into the scan, and `ME` marks your real position. Decoys must be alive, or you can end up flooding the target with SYNs. The book says decoys can be defeated by tracing the path or dropping the replies, and they do not apply to `-sV` or connect scans.
- `-g 53` or `--source-port 53` sends probes from a chosen source port. It targets firewalls that trust traffic by source port alone, which the book calls a surprisingly common misconfiguration. Its worked example is a 2004 scan with `-g 88` against a Windows host. It has no effect on connect scans, `-sV` or NSE.
- `--data-length` pads packets with random bytes. The book says it can make a scan slightly less conspicuous.
- `--spoof-mac` changes the MAC address, and only affects raw-packet scans.
- `-T0` and `-T1` space probes far apart to stay under an IDS threshold. A large scan this way can take weeks, the book says.

The book's own examples are old, from 2004 and 2008, and no recent controlled test of these options against current Snort, Suricata or commercial firewalls turned up in the sources reviewed. Treat any claim that one of them "defeats" a modern firewall as unproven. The Nmap Book also says that if you are caught, hiding your tracks makes your motives look more suspicious, so write evasion tests into your written scope.

## What the defender sees

A Snort sfPortscan setup watches for failed connections within a time window. Its low-sensitivity mode uses a fixed time window, so a scan slower than that window could in theory stay under the radar. The README says only its high-sensitivity mode catches some slow scans. Suricata has no built-in equivalent, and you write a rule with `detection_filter` to count distinct ports hit in a given number of seconds.

Logs are the other half. Most system logs only record a full TCP connection, so a default SYN scan often goes unlogged and a `-sT` scan is more likely to show up. The book adds that a decent IDS catches either one.

The firewall's reply style gives the defender the most leverage. With DROP, Nmap waits out timeouts and retransmits, so the scan crawls. With REJECT, the scan runs as fast as if the ports were closed. The Nmap Book timed `nmap -sS -T4` over 1,000 ports. With all ports open or closed it took about 5 seconds. With a dozen or so common vulnerable ports filtered it took about 12, and with a default-deny rule that opens 5 ports it took about 33.

![Illustration: dropped packets timing out on one side and instant rejections on the other](https://media.aamon.cc/images/83c32e5c-dda3-4492-b3aa-30337f157cd2.jpg)

## Sources

- [Nmap Book: ACK scan](https://nmap.org/book/scan-methods-ack-scan.html)
- [Nmap Book: SYN scan and packet trace](https://nmap.org/book/synscan.html)
- [Nmap Book: Bypassing firewalls and IDS](https://nmap.org/book/man-bypass-firewalls-ids.html)
- [Nmap Book: Firewall subversion](https://nmap.org/book/firewall-subversion.html)
- [Nmap Book: Defenses, firewalls](https://nmap.org/book/nmap-defenses-firewalls.html)
