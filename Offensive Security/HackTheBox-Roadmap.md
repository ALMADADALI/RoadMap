# HackTheBox Roadmap

Structured progression through Hack The Box (HTB)—from Starting Point and Easy/Medium/Hard/Insane machines to specialized tracks, Pro Labs, and HTB Academy certifications (`CWES`, `CPTS`, `CAPE`).

---

## Overview (In Plain English)

TryHackMe guides you step-by-step with questions and hints. **Hack The Box (HTB)** drops you in front of a realistic target IP with zero clues and says: *"Figure out what is running, find the chain of mistakes, get a user shell, and escalate to root or SYSTEM."*

At first, staring at a blank Nmap scan with no hints feels intimidating—that is completely normal. The secret to succeeding on HTB isn't memorizing secret tricks; it's building a **repeatable methodology**:
1. Enumerate every port and web route thoroughly
2. Take clean notes so you never forget what you already checked
3. Chain small clues together (like an exposed config file -> SSH/DB password -> local sudo rule)
4. Read writeups *only* after getting genuinely stuck for 45–60 minutes, then turn the new technique into a reusable note

---

## Before You Start (Prerequisites)

Jumping straight into Medium HTB boxes before knowing basic Linux, HTTP, and scanning leads to frustration. Knock out these basics first:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Lab VPN setup, methodology mindset, and note-taking habits
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — OpenVPN routing, TCP/UDP ports, DNS/vhosts (`/etc/hosts`), and SMB/HTTP
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Bash/PowerShell fluency, permissions, and basic administration
- [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) — Clean `Nmap` + `ffuf` enumeration workflow
- [Web Application Security](Web-Application-Security.md) & [Privilege Escalation](Privilege-Escalation.md) — Core foothold and local escalation skills

---

## Step-by-Step Learning Path

### Phase 1: Beginner — Starting Point and Easy Machines

In Phase 1, you get comfortable connecting over OpenVPN, enumerating single services without step-by-step handholding, and solving Easy machines cleanly.

- [ ] Complete **Starting Point Tier 0**: master HTB `OpenVPN` connectivity, basic service logins (`Telnet`, `FTP`, `SMB`, `Redis`, `MongoDB`), and foundational `Nmap` scanning
- [ ] Complete **Starting Point Tier 1**: practice web login bypasses, default credentials, SMB share enumeration, NFS/Rsync, and basic SQL injection (`UNION` / auth bypass)
- [ ] Complete **Starting Point Tier 2**: stabilize reverse shells, chain SSRF/XXE/LFI, and solve introductory Python/`sudo` and Windows service/token privilege escalations
- [ ] Solve **15–20 Easy Boxes** using a strict checklist: full TCP scan (`nmap -p-`) + `-sC -sV`, web vhost/directory fuzzing (`ffuf`/`gobuster`), `searchsploit`, shell stabilization, and `linPEAS`/`winPEAS` triage
- [ ] Practice core Easy box patterns: CMS flaws (WordPress, Joomla, Drupal), basic SQLi/LFI/RCE, SSH key reuse, `sudo -l` GTFOBins, and Windows `SeImpersonatePrivilege` / unquoted paths

**Done When:** You can connect to a brand-new Easy machine, enumerate it from scratch, capture both `user.txt` and `root.txt` with clean notes—and write a short walkthrough explaining every step—on at least 10 boxes without looking up a writeup first.

### Phase 2: Intermediate — Medium Boxes and Specialized Tracks

In Phase 2, boxes stop giving you one-click CVEs. You learn to chain multiple findings across web apps, internal APIs, Active Directory, and custom binaries.

- [ ] Solve **20–25 Medium Boxes** across Linux, Windows, and Active Directory
- [ ] Master **Web & API chaining**: multi-stage chains (SSRF -> internal API -> deserialization/SSTI, JWT tampering, GraphQL introspection, race conditions)
- [ ] Deepen **Linux internals**: custom SUID/binary bugs, container breakouts (`docker.sock`, `lxd`), cron wildcard injection, Python library hijacking, and internal port forwarding (`chisel`/`ligolo-ng`)
- [ ] Build **Windows & Active Directory proficiency**: Kerberoasting, AS-REP Roasting, BloodHound ACL pathing, WinRM/WMI lateral movement, and DPAPI/credential extraction
- [ ] Work through **Specialized HTB Tracks**:
  - **Active Directory Track:** `Responder` + `ntlmrelayx`, BloodHound ACL abuse (`GenericAll`, `WriteDacl`, `ForceChangePassword`), Kerberos delegation (`Constrained`, `RBCD`), and ADCS (`ESC1`/`ESC8`)
  - **Web Security Track:** Custom WAF bypasses, blind SQLi scripts in Python, prototype pollution, and HTTP request smuggling
  - **Reversing & Pwn Track:** ELF/PE static analysis (`Ghidra`), `pwntools` scripts, `ret2libc`/ROP chains, and format string exploits

**Done When:** You can solve Medium Active Directory and multi-step Web boxes reliably, script a blind SQLi or custom exploit in Python when needed, and pivot through a DMZ host using `ligolo-ng` or `chisel`.

### Phase 3: Advanced — Hard/Insane Boxes, Pro Labs, and Certifications

In Phase 3, you simulate full enterprise engagements, audit real source code, and prepare for practical hands-on certifications.

- [ ] Solve **10–15 Hard & Insane Machines**: DMZ web host -> pivot via `ligolo-ng` -> exploit internal CI/database server -> cross AD forest trusts; audit custom source code (Go, Rust, Node.js, C/C++); and exploit binaries with ASLR/PIE/NX or EDR/AMSI-constrained Windows hosts
- [ ] Progress through **HTB Pro Labs** in order:
  1. **Dante (Beginner/Intermediate):** Multi-subnet pivoting, web exploitation, buffer overflows, and intro AD
  2. **Zephyr (Intermediate):** Enterprise AD, Kerberos delegation, ACL chains, MSSQL pivoting, and multi-domain trusts
  3. **Offshore / RastaLabs (Intermediate/Advanced):** Corporate AD with AV/EDR evasion, C2 tradecraft, AppLocker bypasses, and lateral movement
  4. **Cybernetics / APTlabs (Advanced):** Full adversary emulation, multi-forest compromise, custom binary/exploit dev, and hardened defender-style environments
- [ ] Target **HTB Academy Certifications** aligned to your goal:
  - **CWES (Certified Web Exploitation Specialist, called CBBH until October 2025):** Web enumeration, OWASP flaws, API testing, and chain exploitation
  - **CPTS (Certified Penetration Testing Specialist):** Full black-box network + web + Active Directory pentest + professional executive/technical report
  - **CAPE (Certified Active Directory Pentesting Expert):** Advanced AD internals, forest trusts, ADCS, and defense evasion

**Done When:** You have completed at least one multi-subnet Pro Lab (like `Dante` or `Zephyr`) with complete Obsidian/SysReptor notes and can write a full client-ready pentest report covering every foothold, pivot, and remediation.

### Phase 4: Professional — From Boxes to Client Work

Labs give you a flag. Clients give you a scope, a deadline, and a network that must stay online.

- [ ] Run a Pro Lab like a **real engagement**: written scope, daily notes, an evidence folder, and a fixed end date
- [ ] Solve machines **without hints or writeups** under a time limit, then compare your path with the official one
- [ ] Read the **defensive side**: use Sherlocks to see what your attacks look like in logs

**Portfolio Project:** Write a complete client report for a retired machine or a finished lab, following the platform's rules on sharing. Include an executive summary, findings, evidence, and fixes.

**Done When:** A working tester or an experienced peer reviews your report and says they would send it to a client after small edits only.

---

## How to Do It (Hands-On Methodology & Practice)

Treat every HTB machine like a mini real-world pentest so your habits scale:

1. **Maintain a consistent box template:** Keep an Obsidian/Markdown note per machine (`nmap`, `web`, `creds`, `foothold`, `privesc`, `lessons learned`).
2. **Use the 45-minute rule:** If you are genuinely stuck for 45 minutes with zero new hypotheses, check a small nudge on the HTB forum/Discord—never bang your head on a single rabbit hole for 6 hours, and never copy-paste a full exploit without understanding why it worked.
3. **Add hostnames to `/etc/hosts` immediately:** Whenever a web redirect or Nmap TLS cert shows a domain like `app.target.htb`, map it in `/etc/hosts` and fuzz subdomains/vhosts right away.
4. **Always practice on TryHackMe bridge rooms if a topic feels brand new:** Guided rooms teach the concept fast; HTB tests whether you can spot it unguided.

### Practical Box Startup Playbook

```bash
# 1. Create a structured workspace for the box
mkdir -p ~/htb/<boxname>/{nmap,web,loot,exploits} && cd ~/htb/<boxname>

# 2. Fast full-port discovery + targeted service/script scan
nmap -p- --min-rate 3000 -T4 10.10.11.X -oN nmap/all_ports.txt
PORTS=$(grep -oP '^\d+(?=/tcp\s+open)' nmap/all_ports.txt | tr '\n' ',' | sed 's/,$//')
nmap -sC -sV -p"$PORTS" 10.10.11.X -oA nmap/detailed

# 3. Map hostname in /etc/hosts and fuzz directories + vhosts
echo "10.10.11.X target.htb" | sudo tee -a /etc/hosts
ffuf -u http://target.htb/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -mc 200,301,302,403 -o web/dirs.json
ffuf -u http://target.htb/ -H "Host: FUZZ.target.htb" -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -fs <BASELINE_SIZE>
```

### Hands-On Practice: TryHackMe Bridge Rooms

Use these TryHackMe Easy, Medium, and Hard CTF rooms from the [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md) as stepping stones alongside HTB boxes:

#### Beginner Bridge (Easy CTFs)
- [Basic Pentesting](https://tryhackme.com/room/basicpentestingjt), [RootMe](https://tryhackme.com/room/rrootme), [Simple CTF](https://tryhackme.com/room/easyctf), [Kenobi](https://tryhackme.com/room/kenobi), [Ignite](https://tryhackme.com/room/ignite), [LazyAdmin](https://tryhackme.com/room/lazyadmin), [Blue](https://tryhackme.com/room/blue), [Ice](https://tryhackme.com/room/ice), [Blaster](https://tryhackme.com/room/blaster), [Overpass](https://tryhackme.com/room/overpass), [Startup](https://tryhackme.com/room/startup), [VulnNet: Internal](https://tryhackme.com/room/vulnnetinternal)

#### Intermediate Bridge (Medium CTFs)
- [Mr Robot CTF](https://tryhackme.com/room/mrrobot), [Boiler CTF](https://tryhackme.com/room/boilerctf2), [Wonderland](https://tryhackme.com/room/wonderland), [Dogcat](https://tryhackme.com/room/dogcat), [Relevant](https://tryhackme.com/room/relevant), [Watcher](https://tryhackme.com/room/watcher), [Marketplace](https://tryhackme.com/room/marketplace), [Bookstore](https://tryhackme.com/room/bookstoreoc), [SQHell](https://tryhackme.com/room/sqhell), [The Great Escape](https://tryhackme.com/room/thegreatescape), [Fortress](https://tryhackme.com/room/fortress)

#### Advanced Bridge (Hard CTFs)
- [Brainpan 1](https://tryhackme.com/room/brainpan), [Daily Bugle](https://tryhackme.com/room/dailybugle), [Retro](https://tryhackme.com/room/retro), [Borderlands](https://tryhackme.com/room/borderlands), [Internal](https://tryhackme.com/room/internal), [Iron Corp](https://tryhackme.com/room/ironcorp), [Year of the Dog](https://tryhackme.com/room/yearofthedog), [Year of the Owl](https://tryhackme.com/room/yearoftheowl), [EnterPrize](https://tryhackme.com/room/enterprize), [Ra](https://tryhackme.com/room/ra)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Only attack machines inside your active HTB VPN lab (`10.10.x.x` / `10.129.x.x`) or authorized platforms:** Never point HTB scripts or scanners at public IPs or non-lab domains. Also follow HTB's platform rules: never spoil active machines publicly or attack HTB infrastructure itself.
- **Don't rely on Metasploit `auto-exploit` or full writeups to "clear" boxes:** Clicking through a walkthrough to grab a flag teaches zero problem-solving. If you used a writeup, reset the box a week later and solve it completely from your own notes.
- **Don't forget to stabilize your reverse shell:** Running commands in a raw `nc` shell where `Ctrl+C` kills your session and `sudo` won't accept input wastes huge amounts of time.
- **Don't tunnel blindly on a single rabbit hole:** If you have spent 30 minutes fuzzing one web form with zero changes in response, step back and check the other open ports or vhosts you skipped.
- **Don't skip cleaning up `/etc/hosts` or VPN routes between targets:** Old `/etc/hosts` entries pointing to recycled IPs cause mysterious web errors on your next box.

---

## Free Tools & Resources

- **Platforms:** [Hack The Box](https://www.hackthebox.com/), [HTB Academy](https://academy.hackthebox.com/), [TryHackMe](https://tryhackme.com/)
- **Enumeration & Wordlists:** [SecLists](https://github.com/danielmiessler/SecLists), [ffuf](https://github.com/ffuf/ffuf), [NetExec](https://github.com/Pennyw0rth/NetExec), [PEASS-ng](https://github.com/carlospolop/PEASS-ng)
- **Pivoting & Exploitation:** [ligolo-ng](https://github.com/nicocha30/ligolo-ng), [chisel](https://github.com/jpillora/chisel), [Impacket](https://github.com/fortra/impacket), [Pwntools](https://github.com/Gallopsled/pwntools)
- **Note-Taking & Reporting:** [Obsidian](https://obsidian.md/), [SysReptor](https://github.com/Syslifters/sysreptor), [HighOn.Coffee Pentest Cheat Sheet](https://highon.coffee/blog/penetration-testing-tools-cheat-sheet/)

---

## How to Proceed Next

- **Sharpen Each Domain Behind HTB Boxes:**
  - [Web Application Security](Web-Application-Security.md) & [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md) for web footholds
  - [Privilege Escalation](Privilege-Escalation.md) for turning user flags into `root`/`SYSTEM`
  - [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) & [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md) for AD & Pro Labs
  - [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md) for CPTS-style reporting
- **Cross-Links:** [Offensive Security Index](README.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking Guide](../Android%20Hacking/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
