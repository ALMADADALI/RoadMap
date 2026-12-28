# Foundations Roadmap

Master the **10 core technical pillars** required before specializing in either [Defensive Security](../Defensive%20Security/README.md) or [Offensive Security](../Offensive%20Security/README.md). Every roadmap below is written in plain, beginner-friendly English with step-by-step checklists, safe copy-pasteable practice commands, common mistakes to avoid, and mapped [TryHackMe](../TryHackMe%20RoadMap/README.md) rooms.

---

## Learning Sequence (All 10 Pillars)

| Order | Topic | Core Focus | Key Hands-On Labs |
| :--- | :--- | :--- | :--- |
| 1 | [Security Fundamentals & Career](./Security-Fundamentals-and-Career.md) | CIA triad, AuthN/AuthZ, Least Privilege, Zero Trust, STRIDE, Kill Chain, MITRE ATT&CK, career tracks | `startingoutincybersec`, `principlesofsecurity`, `adventofcyber3` |
| 2 | [Networking & Protocols](./Networking-and-Protocols.md) | OSI/TCP-IP, subnetting/CIDR, DNS/HTTP/TLS/SMB/Kerberos, switching/routing, firewalls/NAT/VPNs | `introtonetworking`, `httpindetail`, `dnsindetail`, `tshark` |
| 3 | [Linux & Windows Internals](./Linux-and-Windows-Internals.md) | Linux CLI/permissions/systemd/auditd, Windows Registry/services/PowerShell/AD basics | `linuxfundamentalspart1`–`3`, `windowsfundamentals1xbx`–`3xzx` |
| 4 | [Home Lab & Virtualization](./Home-Lab-and-Virtualization.md) | VirtualBox/VMware/Proxmox, Kali, Ubuntu, Windows AD lab, snapshots, isolated Host-Only/NAT networks | `openvpn`, `attacktivedirectory`, `openvas` |
| 5 | [Programming & Scripting](./Programming-and-Scripting.md) | Bash/PowerShell automation, regex, Python for security & APIs, reading C/Go/Rust/JS | `pythonbasics`, `bashscripting`, `catregex`, `rust`, `yara` |
| 6 | [Web Technologies & Browser Internals](./Web-Technologies-and-Browser-Internals.md) | HTML/CSS/JS/DOM, HTTP, Cookies/Sessions/JWT, Same-Origin Policy, CORS, REST/GraphQL | `walkinganapplication`, `webfundamentals`, `burpsuitebasics` |
| 7 | [Databases & SQL Foundations](./Databases-and-SQL-Foundations.md) | Relational SQL vs NoSQL, queries, auth, schemas, app-to-DB connections & parameterization | `sqlilab`, `sqlinjectionlm`, `injection`, `poster`, `couch` |
| 8 | [Git, Docker & Cloud Basics](./Git-Docker-and-Cloud-Basics.md) | Git/GitHub workflows & secret hygiene, Docker containers/Compose, AWS/Azure/GCP core concepts | `githappens`, `gitandcrumpets`, `ultratech1`, `kuberneteschalltdi2020` |
| 9 | [Cryptography & PKI](./Cryptography-and-PKI.md) | Encoding vs hashing vs encryption, AES/ChaCha20, RSA/ECC, PKI/TLS, Argon2id password storage | `cryptographyfordummies`, `crackthehash`, `passwordsecurity` |
| 10 | [Certifications, Portfolio & Job Hunt](./Certifications-Portfolio-and-Job-Hunt.md) | Sec+/Net+, eJPT, PNPT, BTL1, CDSA, CPTS, OSCP, GitHub writeups, avoiding cert-collecting traps | `startingoutincybersec`, `introtoresearch`, `learncyberin25days` |

**Career guide:** [Career Paths by Role](./Career-Paths-by-Role.md) gives ten security jobs, the roadmap order for each one, a 12-month plan, and a portfolio scorecard.

---

## How to Use This Track

1. **Follow the sequence in order** — networking, OS internals, and a working home lab multiply the value of every security tool you touch later.
2. **Use the checklists and milestones** — finish each phase's *"You are ready to move on when..."* gate before rushing ahead.
3. **Branch after Foundations** — once comfortable with packets, OS shells, scripting, web/DBs, cloud, and crypto, continue into:
   - [Defensive Security Roadmap](../Defensive%20Security/README.md) (SOC, DFIR, PCAP, Malware, Detection Engineering, Cloud Hardening, AppSec, GRC)
   - [Offensive Security Roadmap](../Offensive%20Security/README.md) (Recon, Web, AD, PrivEsc, Exploit Dev, Red Teaming)
   - [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking](../Android%20Hacking/README.md) · [TryHackMe RoadMap](../TryHackMe%20RoadMap/README.md)
