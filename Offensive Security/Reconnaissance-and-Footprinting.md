# Reconnaissance and Footprinting Roadmap

Systematic target discovery, open-source intelligence gathering, DNS/subdomain mapping, network scanning, and service fingerprinting to build a complete attack surface map before you send a single exploit.

---

## Overview (In Plain English)

Imagine trying to inspect a massive building's security without knowing how many doors, windows, loading docks, or side alleys it has. That is what jumping straight into exploitation without reconnaissance feels like.

**Reconnaissance (recon)** is simply making a complete map of everything your authorized target exposes on the internet or an internal network. It breaks down into two halves:
- **Passive Recon (Zero-Touch):** Looking up public records, search engines, certificate logs, and old web archives without ever sending a packet directly to the target's servers.
- **Active Recon (Direct Probing):** Asking the target's DNS servers, web servers, and network ports directly what services they are running, what versions are installed, and what hidden folders exist.

Good recon wins engagements before exploitation even begins. Most real-world findings come not from breaking the hardened front door, but from finding the forgotten staging server, exposed `.git` folder, or old admin panel nobody remembered was still online.

---

## Before You Start (Prerequisites)

Before diving into recon tools, make sure you understand what IP addresses, ports, DNS records, and terminal commands are doing under the hood:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Rules of engagement, scope boundaries, and threat modeling basics
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — TCP vs. UDP, ports, DNS record types, HTTP headers, and subnetting/CIDR
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Bash CLI, pipes, `grep`/`awk`, and managing output files
- [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Deep-dive open-source intelligence techniques if you want to specialize in passive discovery

---

## Step-by-Step Learning Path

### Phase 1: Beginner — Passive Recon and OSINT Foundations

In Phase 1, you learn how to map an organization's digital footprint using only public sources—zero direct traffic sent to the target.

- [ ] Understand the difference between **passive recon** (third-party data) and **active recon** (direct packets to target infrastructure)
- [ ] Run WHOIS and ASN/RIR lookups (ARIN, RIPE, APNIC, LACNIC, AFRINIC) to find domain ownership, registrars, and IP netblocks owned by a lab organization
- [ ] Practice search engine dorking (`site:`, `filetype:`, `intitle:`, `inurl:`, `ext:`) using the Google Hacking Database (GHDB) to find exposed docs or login portals
- [ ] Query Certificate Transparency (CT) logs (`crt.sh`) and internet-wide scan caches (Shodan, Censys) to discover subdomains and open services without touching the host
- [ ] Inspect historical snapshots on the Wayback Machine (`archive.org`) to spot retired endpoints, old parameter names, and removed files
- [ ] Harvest public email naming patterns and document metadata (ExifTool, Metagoofil, FOCA) on authorized sample documents

**Done When:** Given a fictional or authorized lab domain, you can build a clean one-page map containing its ASN/IP ranges, registrar info, email format, at least 10 subdomains from CT logs/search caches, and historical URLs—without sending a single packet to the target server.

### Phase 2: Intermediate — DNS, Subdomain, and Network Enumeration

In Phase 2, you move to controlled active probing in your lab environment to verify live hosts, open ports, and hidden web paths.

- [ ] Query DNS records manually with `dig` (`A`, `AAAA`, `MX`, `NS`, `TXT`, `SOA`, `SRV`, `PTR`) to read mail servers, SPF/DMARC rules, and name servers
- [ ] Test authoritative name servers for misconfigured DNS zone transfers (`AXFR`) and brute-force missing subdomains/vhosts
- [ ] Run host discovery and port scanning properly: fast initial sweeps (`RustScan` or `Masscan`) followed by targeted `Nmap` service/version (`-sC -sV`) and full-port (`-p-`) + top UDP (`-sU`) scans
- [ ] Understand basic firewall/IDS behavior and Nmap timing/evasion flags (`-T0`..`-T4`, `-Pn`, `--scan-delay`, source port options) and why aggressive scans break fragile lab boxes
- [ ] Fingerprint web technologies (`WhatWeb`, `Wappalyzer`) and fuzz hidden directories, files, and virtual hosts (`ffuf`, `gobuster`) using SecLists wordlists

**Done When:** On a fresh TryHackMe or HackTheBox machine, you consistently capture all open TCP and top UDP ports in saved output files (`-oA`), identify the exact web stack and virtual hosts, and discover hidden directories before attempting any exploit.

### Phase 3: Advanced — Deep Service Enumeration and Attack Surface Mapping

In Phase 3, you stop treating Nmap output as the finish line and learn to interrogate every non-web service manually, bypass CDN/WAF blind spots, and organize massive target maps.

- [ ] Enumerate **SMB / NetBIOS (139/445)** for null sessions, readable shares, password policies, and user/SID cycling (`enum4linux-ng`, `smbclient`, `smbmap`, `NetExec`)
- [ ] Enumerate **SNMP (161/UDP)** using community strings (`public`/`private`) and walk MIB trees (`snmpwalk`, `snmpcheck`) to reveal running processes, internal IPs, and hardcoded credentials
- [ ] Query **LDAP (389/636)** for anonymous binds, naming contexts, and domain structure (`ldapsearch`, `ADExplorer`)
- [ ] Probe **SMTP (25/465/587)** (`VRFY`/`EXPN`/`RCPT TO`), **NFS (2049)** (`showmount -e`), and **RPC (111)** (`rpcinfo`) for valid users and mountable shares
- [ ] Test specialized services where in scope: IPsec VPNs (`ike-scan` aggressive mode), VoIP/SIP (`svmap`), and IPv6 SNMP (`Enyx`)
- [ ] Practice origin IP discovery behind CDNs/WAFs in lab scenarios using historical DNS records, SSL certificate hashes, and favicon hashes
- [ ] Generate target-specific custom wordlists from scraped terminology (`CeWL` + `RSMangler`) and organize recon graphs in `XMind`, `Obsidian`, or `Dradis`

**Done When:** You can take an unfamiliar multi-service lab host (SMB + SNMP + NFS + web behind a reverse proxy), extract every user list, mounted share, and hidden vhost systematically, and hand off a structured attack-surface note ready for exploitation.

### Phase 4: Professional — Continuous Attack Surface Management

A single scan is old the next day. Professionals watch for change.

- [ ] Build a **recon pipeline** that stores results, compares them with the last run, and reports only what is new
- [ ] Prove **ownership** of each asset before you test it, because shared hosting and acquired companies cause scope mistakes
- [ ] Rank assets by **likely weakness**: forgotten test systems, old versions, exposed admin panels, and cloud storage

**Portfolio Project:** Build a monitoring pipeline for a domain you own. Publish the code, the data model, rate limits, scope checks, and a sample change report.

**Done When:** When you add a new test subdomain, your pipeline finds it within a day, and it refuses to scan anything outside the scope file.

---

## How to Do It (Hands-On Methodology & Practice)

Follow this exact four-step loop on every authorized lab target so nothing slips through the cracks:

1. **Create a clean workspace first:** Make a target folder (`mkdir -p ~/labs/<target>/{nmap,web,notes}`) so every scan log is saved automatically.
2. **Run passive checks before sending packets:** Check `crt.sh`, `dig`, and public search caches first. Verify every IP and domain is explicitly inside your scope sheet.
3. **Scan fast, then scan deep (and save everything):**
   - Start with a quick full-TCP discovery or `RustScan`, then run targeted `Nmap` scripts (`-sC -sV`) only on open ports, plus a background UDP top-50 scan.
4. **Enumerate every open port in order:** Never stop at port 80/443 if 21 (FTP), 111/2049 (NFS), 161 (SNMP), or 445 (SMB) are open.

### Practical Command Playbook

```bash
# 1. DNS records and zone transfer test (replace with your authorized lab domain)
dig target.lab ANY +noall +answer
dig target.lab MX
dig target.lab NS
dig axfr @ns1.target.lab target.lab
dnsrecon -d target.lab -t std,brt

# 2. Subdomain discovery (passive + CT logs)
theHarvester -d target.lab -b crtsh,dnsdumpster,shodan
sublist3r -d target.lab

# 3. Fast port sweep + detailed Nmap service/script scan (always save with -oA)
rustscan -a 10.10.10.10 --ulimit 5000 -- -sC -sV -oA nmap/initial
nmap -sC -sV -p- -T4 -oA nmap/full_tcp 10.10.10.10
nmap -sU --top-ports 50 -oA nmap/top_udp 10.10.10.10

# 4. Web tech fingerprinting, directory fuzzing, and vhost discovery
whatweb https://target.lab
ffuf -u https://target.lab/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -mc 200,301,302,403 -o web/ffuf_dirs.json
gobuster vhost -u https://target.lab -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt

# 5. Deep service enumeration (SMB, SNMP, NFS, SMTP)
enum4linux-ng -A 10.10.10.10 | tee notes/enum4linux.txt
smbmap -H 10.10.10.10 -u '' -p ''
smbclient -L //10.10.10.10 -N
snmpwalk -v2c -c public 10.10.10.10
showmount -e 10.10.10.10
smtp-user-enum -M VRFY -U /usr/share/seclists/Usernames/Names/names.txt -t 10.10.10.10

# 6. Build a custom target wordlist from the website
cewl https://target.lab -d 2 -m 5 -w notes/custom_words.txt
```

### Mapped TryHackMe Labs

#### Recon & OSINT Rooms
- [Passive Reconnaissance](https://tryhackme.com/room/passiverecon)
- [Active Reconnaissance](https://tryhackme.com/room/activerecon)
- [Content Discovery](https://tryhackme.com/room/contentdiscovery)
- [OhSINT](https://tryhackme.com/room/ohsint)
- [Shodan.io](https://tryhackme.com/room/shodan)
- [Google Dorking](https://tryhackme.com/room/googledorking)
- [Searchlight - IMINT](https://tryhackme.com/room/searchlightosint)
- [WebOSINT](https://tryhackme.com/room/webosint)
- [Sakura Room](https://tryhackme.com/room/sakura)
- [DNS Manipulation](https://tryhackme.com/room/dnsmanipulation)

#### Scanning & Recon Tooling Rooms
- [Nmap Live Host Discovery / Nmap01](https://tryhackme.com/room/nmap01)
- [Further Nmap](https://tryhackme.com/room/furthernmap)
- [RustScan](https://tryhackme.com/room/rustscan)
- [Sublist3r (RP: Sublist3r)](https://tryhackme.com/room/rpsublist3r)
- [ffuf](https://tryhackme.com/room/ffuf)
- [Nessus (RP: Nessus Redux)](https://tryhackme.com/room/rpnessusredux)
- [OpenVAS](https://tryhackme.com/room/openvas)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Never scan or enumerate targets without written authorization:** Even "just running Nmap" or directory fuzzing against a random website or company IP is unauthorized access/probing under computer crime laws in most jurisdictions. Stick strictly to your own lab VMs, TryHackMe, HackTheBox, or explicit written scope.
- **Don't blindly trust default Nmap top-1000 TCP scans:** Real services—and CTF footholds—often hide on high TCP ports (like `8080`, `9001`, `50000`) or UDP ports (`161` SNMP, `69` TFTP). Always follow up with `-p-` and a top-UDP check.
- **Don't fire high-rate fuzzers blindly without reading HTTP responses:** Running `ffuf` or `gobuster` with 200 threads can crash a fragile lab app, trigger rate limits, or fill your terminal with false positives if a server returns `200 OK` for custom 404 pages. Always inspect one baseline 404 response first and filter by size (`-fs`) or word count (`-fw`).
- **Don't ignore scope boundaries on shared domains/CDNs:** In bug bounty or pentest scopes, a domain might resolve to a third-party SaaS provider or CDN IP you are **not** allowed to scan. Always verify IP ownership before running port scans.
- **Don't skip saving output and taking notes:** Running `nmap` without `-oA` or `tee` forces you to rescan later, wastes time, and leaves you without evidence for reporting.

---

## Free Tools & Resources

- **Search & Internet Scanners:** [Shodan](https://www.shodan.io/), [Censys](https://censys.io/), [Google Hacking Database](https://www.exploit-db.com/google-hacking-database), [Startpage](https://startpage.com/), [crt.sh](https://crt.sh/)
- **WHOIS & ASN:** [Whois DomainTools](https://whois.domaintools.com/), [who.is](https://who.is/), [BGP Toolkit](https://bgp.he.net/), [Netcraft](https://www.netcraft.com/)
- **OSINT Suites:** [theHarvester](https://github.com/laramies/theHarvester), [Maltego](https://www.maltego.com/downloads/), [Recon-ng](https://github.com/lanmaster53/recon-ng), [Sherlock](https://github.com/sherlock-project/sherlock), [OSINT Framework](https://osintframework.com/)
- **Web History & Metadata:** [archive.org](https://archive.org/), [Metagoofil](https://github.com/laramies/metagoofil), [FOCA](https://github.com/ElevenPaths/FOCA), [ExifTool](https://exiftool.org/)
- **Wordlists & Fuzzing:** [SecLists](https://github.com/danielmiessler/SecLists), [ffuf](https://github.com/ffuf/ffuf), [Gobuster](https://github.com/OJ/gobuster), [Feroxbuster](https://github.com/epi052/feroxbuster)
- **Reference:** [Pentest Book](https://pentestbook.six2dez.com/) & [HighOn.Coffee Pentest Cheat Sheet](https://highon.coffee/blog/penetration-testing-tools-cheat-sheet/)

---

## How to Proceed Next

- **Next Core Track:** Move directly into [Web Application Security](Web-Application-Security.md) to test the web surfaces and APIs you just discovered.
- **Deepen Passive Discovery:** Work through the full 9-module [OSINT Roadmap](../OSINT%20Roadmap/README.md).
- **Internal Network & Bug Bounty Paths:** Pair recon with [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md), [Bug Bounty Methodology](Bug-Bounty-Methodology.md), or [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md).
- **Platform Practice:** Browse [HackTheBox Roadmap](HackTheBox-Roadmap.md) and [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md), or return to the [Offensive Security Index](README.md).
