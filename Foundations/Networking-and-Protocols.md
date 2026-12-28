# Networking & Protocols

## The big picture

Every attack, every defensive alert, and every cloud request travels across a network. If you do not understand how packets move from one computer to another, looking at firewall logs, Wireshark captures, or Nmap output feels like reading a foreign language.

Think of a computer network like the postal system. Your message (data) gets put inside an envelope with an apartment number (**port number**), placed inside a shipping box with a street address (**IP address**), and handed to a local delivery truck using a license plate (**MAC address**). Routers act like post offices forwarding boxes between cities, DNS acts like the phonebook translating names into addresses, and TLS acts like a tamper-proof lockbox around the contents.

This roadmap takes you from basic IP addresses and ports all the way to reading DNS, HTTP/TLS, SMB, and Kerberos traffic with confidence.

![How a secure connection opens. First three TCP messages, then the TLS greeting with the certificate, then encrypted data.](../images/tcp-tls-handshake.svg)

---

## Before you start

- **Prior Roadmaps:** [Security Fundamentals & Career](./Security-Fundamentals-and-Career.md).
- **Tools Needed:** Any Linux, macOS, or Windows terminal (`ping`, `curl`, `ip` / `ipconfig`), plus [Wireshark](https://www.wireshark.org/) installed locally for inspecting packet captures.

---

## The learning path

### Phase 1: Core Models, IP Addressing & Transport

- [ ] **Understand OSI (7-Layer) vs TCP/IP (4-Layer) Models** — Know what each layer actually does in practice: Physical/Link (MAC addresses, Ethernet frames), Network (IP addresses, routing packets), Transport (TCP/UDP segments, port numbers), and Application (DNS, HTTP, SSH payloads).
- [ ] **Follow Encapsulation & Decapsulation** — Trace how data wraps in headers going down the stack (`Payload -> Segment -> Packet -> Frame`) and unwraps going back up on the receiving machine.
- [ ] **Learn IPv4 Addressing & Subnetting (CIDR)** — Convert binary/decimal for common masks (`/8`, `/16`, `/24`, `/28`, `/32`), calculate network vs broadcast addresses, and recognize private RFC 1918 ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), loopback (`127.0.0.0/8`), and link-local (`169.254.0.0/16`).
- [ ] **Learn IPv6 Essentials** — Read 128-bit hex notation, zero compression (`::`), link-local addresses (`fe80::/10`), and how NDP replaces ARP.
- [ ] **Compare TCP vs UDP** — Trace the TCP three-way handshake (`SYN` -> `SYN-ACK` -> `ACK`), graceful close (`FIN`) vs abrupt reset (`RST`), sequence/acknowledgment numbers, and contrast that with fast, connectionless UDP datagrams.
- [ ] **Memorize Essential Ports & Services** — Know what lives on `20/21` (FTP), `22` (SSH), `23` (Telnet), `25/587` (SMTP), `53` (DNS), `67/68` (DHCP), `80/443` (HTTP/HTTPS), `88` (Kerberos), `123` (NTP), `135/139/445` (RPC/NetBIOS/SMB), `161/162` (SNMP), `389/636` (LDAP/LDAPS), and `3389` (RDP).

**You are ready to move on when...** you can look at `192.168.10.0/24` and immediately state its usable host range, explain why TCP needs a 3-way handshake while UDP does not, and recognize at least 12 common port numbers without searching.

### Phase 2: Application & Enterprise Protocols

- [ ] **Trace DNS Resolution End-to-End** — Follow how your device asks a recursive resolver, which queries Root -> TLD (`.com`) -> Authoritative nameservers.
- [ ] **Read Common DNS Record Types** — Distinguish `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail server), `TXT` (SPF/DKIM/DMARC verification), `NS` (nameserver), `PTR` (reverse lookup), and `SRV` (service location, heavily used by Active Directory).
- [ ] **Know DNS Transports & Abuse** — Understand why DNS uses UDP/53 normally, TCP/53 for zone transfers (`AXFR`) or large replies, DoH (`443`), and DoT (`853`), plus how attackers abuse DNS for tunneling or cache poisoning.
- [ ] **Dissect HTTP/1.1, HTTP/2 & HTTP/3** — Read HTTP methods (`GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`, `HEAD`), status codes (`2xx` success, `3xx` redirect, `4xx` client error, `5xx` server error), headers (`Host`, `Cookie`, `Authorization`, `X-Forwarded-For`), and why HTTP/2 multiplexes while HTTP/3 runs over QUIC (UDP/443).
- [ ] **Understand HTTPS & TLS 1.2/1.3** — Trace the TLS handshake, Server Name Indication (SNI), cipher negotiation, certificate verification, and why corporate TLS inspection proxies terminate and re-sign traffic.
- [ ] **Learn Enterprise Windows Protocols (SMB & Kerberos)** — Understand **SMB (TCP/445)** file shares (`IPC$`, `ADMIN$`, `C$`), SMB signing, and **Kerberos (TCP/UDP 88)** ticket flows (KDC, TGT vs TGS service tickets, SPNs, and the 5-minute clock-skew limit).

**You are ready to move on when...** you can run `dig` and `curl -I` on a domain you own or test site, explain every header returned, and explain the difference between a DNS `A` record, a TLS certificate, and a Kerberos TGT.

### Phase 3: Switching, Routing, Firewalls, NAT & VPNs

- [ ] **Understand Switching & Layer 2** — Learn how switches map MAC addresses to physical ports (CAM tables), how ARP resolves an IP to a MAC address on a local LAN, and how VLANs (`802.1Q`) separate networks on shared switches.
- [ ] **Recognize Layer 2 Attacks & Defenses** — Know what ARP spoofing, DHCP starvation, and MAC flooding do, and how defenders block them with Dynamic ARP Inspection (DAI), DHCP Snooping, and Port Security.
- [ ] **Distinguish Static vs Dynamic Routing** — Understand default gateways, routing tables, and the high-level roles of OSPF (inside an org) and BGP (between internet providers).
- [ ] **Trace NAT & PAT** — Explain how Source NAT (masquerading) lets 50 devices share one public IP, how Port Forwarding (DNAT) exposes an internal server, and why NAT complicates source-IP tracking in logs.
- [ ] **Compare Firewalls** — Differentiate stateless packet filters (check IP/port per packet), stateful firewalls (track active connections), and Next-Gen Firewalls (inspect application traffic), plus DMZ segmentation.
- [ ] **Understand VPNs & SSH Tunneling** — Compare IPsec, WireGuard, and OpenVPN, and learn the concepts behind SSH local (`-L`), remote (`-R`), and dynamic SOCKS5 (`-D`) port forwarding.

**You are ready to move on when...** you can explain what happens step-by-step when your laptop on `192.168.1.50` visits `https://example.com`—covering ARP, DNS, NAT, firewall rules, TCP, TLS, and HTTP.

### Phase 4: Designing Secure Networks

The next step after understanding packets is deciding where they are allowed to go.

- [ ] Design a **segmented network** for a small company: users, servers, guests, management, and backups, with only the needed paths open
- [ ] Learn **BGP, DNSSEC, IPv6 security, and zero trust access**, and what fails when each one is set up badly
- [ ] Automate **configuration checks** with Python (Netmiko or NAPALM), and compare the network with its written design

**Portfolio Project:** Design and build a segmented network in GNS3, EVE-NG, or Containerlab. Publish the diagram, address plan, firewall policy, and automated tests of allowed and blocked traffic.

**You are ready to move on when...** your test script proves every rule in the policy, and it fails when you open one extra port by mistake.

---

## Practice

### Safe Local Networking Commands
Run these safe inspection commands on your own machine or local lab VM:

```bash
# Linux: Inspect network interfaces, routing table, and ARP/neighbor cache
ip addr show
ip route show
ip neigh show

# Linux: View listening services and active connections with process names
ss -tulnp
```

```powershell
# Windows: Inspect IP config, routes, and active connections with owning PID
ipconfig /all
route print
netstat -ano
```

```bash
# Query DNS records cleanly and trace resolution path
dig +trace example.com
dig example.com MX +short
dig example.com TXT +short

# Inspect HTTP response headers and TLS certificate details safely
curl -Iv https://example.com
openssl s_client -connect example.com:443 -servername example.com </dev/null
```

### Mini-Project: Capture & Read Your Own Traffic
1. Open **Wireshark** and select your active network interface (or loopback for local test traffic).
2. Filter by `dns || http || tls.handshake` while loading a single webpage.
3. Click one DNS packet -> expand **Domain Name System** to see the query and returned IP.
4. Click one TCP `SYN` packet -> right-click -> **Follow -> TCP Stream** to watch the handshake and TLS ClientHello (`Server Name`) happen in order.

### TryHackMe Hands-On Rooms

1. **Core Networking**
   - [Intro to Networking](https://tryhackme.com/room/introtonetworking) — OSI model, TCP/IP, `ping`, `traceroute`, `whois`, `dig`
   - [What is Networking?](https://tryhackme.com/room/whatisnetworking) — IP addresses, MAC addresses, and basic packets
   - [BP: Networking](https://tryhackme.com/room/bpnetworking) — Structured networking primer
   - [Intro to LAN](https://tryhackme.com/room/introtolan) — Topologies, switches, routers, subnetting, ARP, DHCP
2. **Protocol Deep Dives**
   - [HTTP in Detail](https://tryhackme.com/room/httpindetail) — Requests, responses, headers, cookies, status codes
   - [DNS in Detail](https://tryhackme.com/room/dnsindetail) — Hierarchy, record types, practical resolution
   - [Extending Your Network / Firmware](https://tryhackme.com/room/rfirmware) — Network appliance and firmware context
3. **Packet & Port Visibility**
   - [TShark](https://tryhackme.com/room/tshark) — CLI packet filtering and extraction
   - [Nmap Live Host Discovery / Intro](https://tryhackme.com/room/nmap01) & [Further Nmap](https://tryhackme.com/room/furthernmap) — Scan types and TCP flag behavior (use only against authorized lab targets!)

---

## Mistakes to avoid

- **Memorizing OSI Definitions Without Looking at Packets:** Knowing the mnemonic *"Please Do Not Throw Sausage Pizza Away"* does not help if you have never opened Wireshark to see an actual Ethernet frame or TCP header.
- **Confusing Private IPs with Public IPs:** Trying to connect to someone else's `192.168.1.10` over the internet—or assuming a machine behind NAT is directly reachable—wastes hours of lab troubleshooting.
- **Ignoring DNS When Troubleshooting:** Half of "network is down" bugs are actually broken DNS resolution, wrong `/etc/resolv.conf` settings, or firewall rules blocking UDP/53.
- **Running Nmap Against External Networks:** Never scan public domains, school servers, or random IPs on the internet. Practice scanning only on your local lab VMs (`192.168.x.x` / `10.x.x.x`) or TryHackMe target IPs.
- **Assuming Encryption Means Invisible:** HTTPS hides the URL path and payload, but defenders and network monitors still see the destination IP, port, packet sizes, timing, and often the domain name in DNS or TLS SNI.

---

## Free tools

| Tool / Resource | Purpose | Link / Reference |
| :--- | :--- | :--- |
| **Wireshark / TShark** | Interactive and CLI packet capture & dissection | [wireshark.org](https://www.wireshark.org/) |
| **tcpdump** | Lightweight terminal packet capture with BPF filters | [tcpdump.org](https://www.tcpdump.org/manpages/tcpdump.1.html) |
| **Nmap** | Host discovery and port/service fingerprinting (lab targets only) | [nmap.org](https://nmap.org/) |
| **Professor Messer Network+ (Free)** | Clear video explanations of core networking concepts | [professormesser.com](https://www.professormesser.com/) |
| **Beej's Guide to Network Concepts** | Friendly, deep mental model of sockets and protocols | [beej.us/guide/bgnet0](https://beej.us/guide/bgnet0/) |

---

## What to learn next

- **Next in Foundations:** Move to [Linux & Windows Internals](./Linux-and-Windows-Internals.md) to see how operating systems open sockets, manage services, and log network activity.
- **Defensive Path:** Go deeper into Zeek, Suricata, and C2 traffic detection in [Network Defense & PCAP Analysis](../Defensive%20Security/Network-Defense-and-PCAP-Analysis.md).
- **Offensive Path:** Apply port scanning and DNS enumeration in [Reconnaissance & Footprinting](../Offensive%20Security/Reconnaissance-and-Footprinting.md).
