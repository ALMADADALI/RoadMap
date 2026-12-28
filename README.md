# Cybersecurity Roadmaps

A structured, end-to-end cybersecurity curriculum curated by [CYBER MIND SPACE](https://www.cybermindspace.com/).

**[Open the interactive roadmap](https://almadadali.github.io/RoadMap/)** to explore every topic on one map.

This repository is designed so students never have to guess **what to learn**, **how to practice**, **what mistakes to avoid**, or **what step comes next**. Every roadmap is written in clear, approachable English and organized from core IT fundamentals through specialized offensive and defensive tracks.

---

## About This Repository

| Track | Coverage | Location |
| :--- | :--- | :--- |
| **Foundations** | 11 roadmaps covering IT, networking, OS internals, scripting, labs, career paths, and job prep | [Foundations](Foundations/README.md) |
| **Offensive Security** | 19 roadmaps covering web, APIs, Active Directory, exploit dev, vulnerability research, cloud, and red teaming | [Offensive Security](Offensive%20Security/README.md) |
| **Defensive Security** | 16 blue-team roadmaps covering SOC, SIEM, DFIR, malware analysis, threat hunting, detection, cloud defense, AI security, and GRC | [Defensive Security](Defensive%20Security/README.md) |
| **OSINT Roadmap** | 9 structured open-source intelligence modules from IP/domain recon to geolocation | [OSINT Roadmap](OSINT%20Roadmap/README.md) |
| **Android Hacking** | Study path for Android security, with a chapter guide to the *Android Hacker’s Handbook* | [Android Hacking](Android%20Hacking/README.md) |
| **TryHackMe RoadMap** | 360 categorized TryHackMe rooms organized across 24 skill areas from intro to hard CTFs | [TryHackMe RoadMap](TryHackMe%20RoadMap/README.md) |

---

## Recommended Study Paths

Choose the path that matches where you are today. Follow each document in order rather than jumping ahead before completing the hands-on checkpoints. For a full plan for ten security jobs, see [Career Paths by Role](Foundations/Career-Paths-by-Role.md).

### 1. Complete Beginner (New to IT and Security)
1. [Security Fundamentals & Career](Foundations/Security-Fundamentals-and-Career.md)
2. [Networking & Protocols](Foundations/Networking-and-Protocols.md)
3. [Linux & Windows Internals](Foundations/Linux-and-Windows-Internals.md)
4. [Home Lab & Virtualization](Foundations/Home-Lab-and-Virtualization.md)
5. [Programming & Scripting](Foundations/Programming-and-Scripting.md)
6. Continue through the remaining [Foundations](Foundations/README.md) tracks, then pick Offensive or Defensive below.

### 2. Aspiring Penetration Tester / Red Teamer
1. Complete [Foundations](Foundations/README.md) (especially Networking, Linux/Windows, Web Technologies, and Databases).
2. [Reconnaissance and Footprinting](Offensive%20Security/Reconnaissance-and-Footprinting.md) -> [Web Application Security](Offensive%20Security/Web-Application-Security.md) -> [API and GraphQL Hacking](Offensive%20Security/API-and-GraphQL-Hacking.md).
3. [Active Directory and Windows Attacks](Offensive%20Security/Active-Directory-and-Windows-Attacks.md) -> [Privilege Escalation](Offensive%20Security/Privilege-Escalation.md) -> [Network Pentesting and Pivoting](Offensive%20Security/Network-Pentesting-and-Pivoting.md).
4. Practice alongside [TryHackMe RoadMap](TryHackMe%20RoadMap/README.md), [PortSwigger Labs Roadmap](Offensive%20Security/PortSwigger-Labs-Roadmap.md), and [HackTheBox Roadmap](Offensive%20Security/HackTheBox-Roadmap.md).

### 3. Aspiring SOC Analyst / Blue Teamer
1. Complete [Foundations](Foundations/README.md) (especially Networking, Linux/Windows Internals, and Cryptography).
2. [SOC Operations & SIEM](Defensive%20Security/SOC-Operations-and-SIEM.md) -> [Endpoint Security, EDR & Sysmon](Defensive%20Security/Endpoint-Security-EDR-and-Sysmon.md).
3. [Network Defense & PCAP Analysis](Defensive%20Security/Network-Defense-and-PCAP-Analysis.md) -> [Incident Response & DFIR](Defensive%20Security/Incident-Response-and-DFIR.md) -> [Digital Forensics: Memory & Disk](Defensive%20Security/Digital-Forensics-Memory-and-Disk.md).
4. Advance into [Threat Hunting & Detection Engineering](Defensive%20Security/Threat-Hunting-and-Detection-Engineering.md) and [Malware Analysis & Reverse Engineering](Defensive%20Security/Malware-Analysis-and-Reverse-Engineering.md).

### 4. Bug Bounty & Web Application Security Focus
1. [Web Technologies & Browser Internals](Foundations/Web-Technologies-and-Browser-Internals.md) and [Databases & SQL Foundations](Foundations/Databases-and-SQL-Foundations.md).
2. [Web Application Security](Offensive%20Security/Web-Application-Security.md) and [API and GraphQL Hacking](Offensive%20Security/API-and-GraphQL-Hacking.md).
3. [PortSwigger Labs Roadmap](Offensive%20Security/PortSwigger-Labs-Roadmap.md) -> [Source Code Review for Pentesters](Offensive%20Security/Source-Code-Review-for-Pentesters.md) -> [Bug Bounty Methodology](Offensive%20Security/Bug-Bounty-Methodology.md).

---

## How Every Roadmap Is Structured

Every topic roadmap uses the same student-first structure so you always know how to learn and when to advance:

1. **Overview (In Plain English):** Clear explanation of what the subject is and why it matters in real jobs.
2. **Before You Start (Prerequisites):** Exact topics to finish first so you do not get stuck on unfamiliar terminology.
3. **Step-by-Step Learning Path (Phases 1 to 4):** Checklists (`- [ ]`) from beginner to professional, each ending with a **Done When** readiness gate. Phase 4 adds a **Portfolio Project** you can show to employers.
4. **How to Do It (Hands-On Practice):** Safe lab workflows, commands, mini-projects, and curated TryHackMe, HackTheBox, or PortSwigger exercises.
5. **How NOT to Do It (Mistakes & Traps):** Common beginner habits that waste time, plus strict legal and ethical boundaries.
6. **Free Tools, Resources & Next Steps:** Verified tools and direct links to the next roadmap in your progression.

---

## Complete Curriculum Directory

### 1. [Foundations](Foundations/README.md) (`Foundations/` — 11 Roadmaps)

| # | Roadmap | What You Learn |
| :--- | :--- | :--- |
| 1 | [Security Fundamentals & Career](Foundations/Security-Fundamentals-and-Career.md) | CIA triad, risk concepts, core security roles, and study habits |
| 2 | [Networking & Protocols](Foundations/Networking-and-Protocols.md) | OSI/TCP-IP, subnetting, DNS, HTTP/TLS, SMB, Kerberos, routing, and firewalls |
| 3 | [Linux & Windows Internals](Foundations/Linux-and-Windows-Internals.md) | Shell fluency, permissions, processes, systemd, Registry, services, and PowerShell |
| 4 | [Home Lab & Virtualization](Foundations/Home-Lab-and-Virtualization.md) | VirtualBox/VMware/Proxmox, snapshots, Kali/Ubuntu/AD lab networks, and safe isolation |
| 5 | [Programming & Scripting](Foundations/Programming-and-Scripting.md) | Python, Bash, PowerShell automation, regex, API scripting, and reading source code |
| 6 | [Web Technologies & Browser Internals](Foundations/Web-Technologies-and-Browser-Internals.md) | HTML/DOM/JS, cookies, sessions, JWTs, Same-Origin Policy, CORS, and REST/GraphQL |
| 7 | [Databases & SQL Foundations](Foundations/Databases-and-SQL-Foundations.md) | Relational SQL vs NoSQL, queries, authentication, schemas, and app database flows |
| 8 | [Git, Docker & Cloud Basics](Foundations/Git-Docker-and-Cloud-Basics.md) | Git workflows, containerization, Docker Compose, and core cloud architecture |
| 9 | [Cryptography & PKI](Foundations/Cryptography-and-PKI.md) | Encoding vs hashing vs encryption, AES, RSA/ECC, TLS certificates, and key safety |
| 10 | [Certifications, Portfolio & Job Hunt](Foundations/Certifications-Portfolio-and-Job-Hunt.md) | Realistic cert sequencing, GitHub writeups, CV structure, and interview prep |
| 11 | [Career Paths by Role](Foundations/Career-Paths-by-Role.md) | Ten security jobs, study order, portfolio projects, and a 12-month plan |

### 2. [Offensive Security](Offensive%20Security/README.md) (`Offensive Security/` — 19 Roadmaps)

| # | Roadmap | What You Learn |
| :--- | :--- | :--- |
| 1 | [Reconnaissance and Footprinting](Offensive%20Security/Reconnaissance-and-Footprinting.md) | Passive/active recon, DNS and subdomain discovery, port scanning, and service enumeration |
| 2 | [Web Application Security](Offensive%20Security/Web-Application-Security.md) | OWASP Top 10, SQLi, XSS, SSRF, XXE, SSTI, file uploads, and proxy workflows |
| 3 | [API and GraphQL Hacking](Offensive%20Security/API-and-GraphQL-Hacking.md) | OWASP API Top 10, BOLA/IDOR, BFLA, mass assignment, GraphQL, and OAuth2/JWT flaws |
| 4 | [Active Directory and Windows Attacks](Offensive%20Security/Active-Directory-and-Windows-Attacks.md) | BloodHound enumeration, Kerberoasting, AS-REP roasting, relay attacks, and ADCS |
| 5 | [Privilege Escalation](Offensive%20Security/Privilege-Escalation.md) | Linux and Windows local privilege escalation paths, permissions, services, and tokens |
| 6 | [Network Pentesting and Pivoting](Offensive%20Security/Network-Pentesting-and-Pivoting.md) | Internal network assessment, Responder/NTLM relay concepts, and multi-hop pivoting |
| 7 | [Password Cracking and Credential Attacks](Offensive%20Security/Password-Cracking-and-Credential-Attacks.md) | Hash identification, Hashcat, John the Ripper, rule/mask attacks, and safe spraying |
| 8 | [Exploit Development and Binary Exploitation](Offensive%20Security/Exploit-Dev-and-Binary-Exploitation.md) | Assembly, memory layout, stack/heap overflows, ROP chains, and mitigation bypasses |
| 9 | [Source Code Review for Pentesters](Offensive%20Security/Source-Code-Review-for-Pentesters.md) | White-box auditing, tracing sources to sinks, Semgrep, and code-level vulnerability triage |
| 10 | [Mobile App Pentesting (iOS and Android)](Offensive%20Security/Mobile-App-Pentesting-iOS-and-Android.md) | Lab setup, ADB, JADX, APKTool, MobSF, Frida hooking, and iOS IPA analysis |
| 11 | [Wireless, IoT, and Hardware Hacking](Offensive%20Security/Wireless-IoT-and-Hardware.md) | Wi-Fi security, BLE/RF fundamentals, firmware extraction, UART/JTAG, and ICS/OT |
| 12 | [Cloud and Container Offensive Security](Offensive%20Security/Cloud-and-Container-Offensive.md) | Cloud IAM privilege paths, metadata SSRF, storage exposure, and container/K8s escapes |
| 13 | [Red Teaming and Evasion](Offensive%20Security/Red-Teaming-and-Evasion.md) | Adversary emulation lifecycle, initial access, C2 architecture, evasion, and operations |
| 14 | [Social Engineering and Phishing Simulation](Offensive%20Security/Social-Engineering-and-Phishing-Simulation.md) | Authorized awareness campaigns, OSINT pretexts, email auth checks, and reporting metrics |
| 15 | [Bug Bounty Methodology](Offensive%20Security/Bug-Bounty-Methodology.md) | Scope discipline, target selection, manual testing depth, and clear report writing |
| 16 | [Pentest Reporting and Client Communication](Offensive%20Security/Pentest-Reporting-and-Client-Communication.md) | Executive summaries, CVSS scoring, reproducible PoCs, remediation, and retesting |
| 17 | [HackTheBox Roadmap](Offensive%20Security/HackTheBox-Roadmap.md) | Structured progression from Starting Point to Pro Labs and HTB certifications |
| 18 | [PortSwigger Labs Roadmap](Offensive%20Security/PortSwigger-Labs-Roadmap.md) | Complete Web Security Academy path from Apprentice to Expert and BSCP preparation |
| 19 | [Vulnerability Research and Disclosure](Offensive%20Security/Vulnerability-Research-and-Disclosure.md) | Studying CVEs, choosing targets, fuzzing, root cause analysis, and safe disclosure |

### 3. [Defensive Security](Defensive%20Security/README.md) (`Defensive Security/` — 16 Roadmaps)

| # | Roadmap | What You Learn |
| :--- | :--- | :--- |
| 1 | [SOC Operations & SIEM](Defensive%20Security/SOC-Operations-and-SIEM.md) | Tier 1–3 workflows, log ingestion, Splunk/Elastic/Wazuh, triage, and rule tuning |
| 2 | [Incident Response & DFIR](Defensive%20Security/Incident-Response-and-DFIR.md) | IR lifecycle, containment, Windows/Linux artifact triage, and root-cause timelines |
| 3 | [Digital Forensics: Memory & Disk](Defensive%20Security/Digital-Forensics-Memory-and-Disk.md) | Order of volatility, disk imaging, Volatility 3, MFT, Registry, and timeline forensics |
| 4 | [Network Defense & PCAP Analysis](Defensive%20Security/Network-Defense-and-PCAP-Analysis.md) | Wireshark, TShark, Zeek, Suricata, IDS/IPS tuning, and C2 beacon detection |
| 5 | [Malware Analysis & Reverse Engineering](Defensive%20Security/Malware-Analysis-and-Reverse-Engineering.md) | Safe sandboxing, static/dynamic triage, PE/ELF internals, Ghidra, x64dbg, and unpacking |
| 6 | [Threat Hunting & Detection Engineering](Defensive%20Security/Threat-Hunting-and-Detection-Engineering.md) | Hypothesis-driven hunting, Sigma, YARA, Sysmon, and detection-as-code workflows |
| 7 | [Threat Intelligence & MITRE ATT&CK](Defensive%20Security/Threat-Intelligence-and-MITRE-ATTACK.md) | CTI tiers, Diamond Model, Kill Chain, MISP/OpenCTI, and ATT&CK Navigator mapping |
| 8 | [Endpoint Security, EDR & Sysmon](Defensive%20Security/Endpoint-Security-EDR-and-Sysmon.md) | EDR telemetry architecture, modular Sysmon deployment, WEF, auditd, and Velociraptor |
| 9 | [Identity & Access Management Defense](Defensive%20Security/Identity-and-Access-Management-Defense.md) | AD tiering, PAWs, Kerberos/ADCS hardening, MFA/FIDO2, and defensive BloodHound audits |
| 10 | [Email Security & Phishing Defense](Defensive%20Security/Email-Security-and-Phishing-Defense.md) | SPF, DKIM, DMARC, header forensics, attachment sandboxing, and BEC defense |
| 11 | [Vulnerability Management & Patching](Defensive%20Security/Vulnerability-Management-and-Patching.md) | Asset inventory, OpenVAS/Nuclei/Trivy scanning, CVSS + EPSS + KEV prioritization, and SLAs |
| 12 | [Cloud & Infrastructure Hardening](Defensive%20Security/Cloud-and-Infrastructure-Hardening.md) | Zero Trust, least-privilege IAM, CloudTrail/GuardDuty, CIS benchmarks, and OS hardening |
| 13 | [Kubernetes & Container Security](Defensive%20Security/Kubernetes-and-Container-Security.md) | Minimal images, Trivy/Grype scanning, Pod Security Standards, RBAC, and Falco runtime rules |
| 14 | [AppSec & DevSecOps](Defensive%20Security/AppSec-and-DevSecOps.md) | Secure SDLC, STRIDE threat modeling, SAST/DAST/SCA, secret scanning, and CI/CD gates |
| 15 | [GRC, Risk & Compliance](Defensive%20Security/GRC-Risk-and-Compliance.md) | ISO 27001, NIST CSF/800-53, SOC 2, risk registers, audits, and BCP/DR planning |
| 16 | [AI & LLM Security](Defensive%20Security/AI-and-LLM-Security.md) | Prompt injection, safe AI agents, AI red teaming, supply chain, and governance |

### 4. Specialized Guides & Lab Compendiums

- **OSINT Roadmap** (`OSINT Roadmap/`): [Overview](OSINT%20Roadmap/README.md) | [OSINT Tools by Module](OSINT%20Roadmap/OSINT-Tools.md) (9 modules covering IP/domain intel, username tracking, image forensics, phone/email OSINT, breach hunting, crypto tracing, and geolocation)
- **Android Hacking** (`Android Hacking/`): [Overview](Android%20Hacking/README.md) | [Android Hacker’s Handbook Reading Guide](Android%20Hacking/Android%20Hacker%E2%80%99s%20Handbook/README.md) (chapter list for 13 chapters plus Appendices A–C)
- **TryHackMe RoadMap** (`TryHackMe RoadMap/`): [Overview](TryHackMe%20RoadMap/README.md) | [TryHackMe Rooms by Category](TryHackMe%20RoadMap/TryHackMe-Rooms.md) (360 rooms across 24 categories)

---

## Study Rules & Ethics

1. **Practice strictly in authorized environments:** Use your own isolated home lab, TryHackMe, HackTheBox, PortSwigger Web Security Academy, or programs with explicit written scope. Never scan or test targets you do not own or lack written permission to assess.
2. **Learn by building and breaking in labs:** Reading checklists without hands-on practice creates false confidence. Open a terminal, take clean notes, and complete every phase gate before advancing.
3. **Document your work:** Keep structured Markdown notes for every lab or box you solve; those notes become your portfolio and interview preparation.

---

## Community & Official Channels

- **Website:** [cybermindspace.com](https://www.cybermindspace.com/)
- **YouTube:** [@CyberMindSpace](https://www.youtube.com/@CyberMindSpace)
- **Discord:** [Join Discord](https://discord.gg/xxa9H7nVrv)
- **Telegram Channel:** [t.me/cybermindspace](https://t.me/cybermindspace)
- **X (Twitter):** [@CyberMindSpace](https://x.com/CyberMindSpace)
- **Instagram:** [@cyber_mind_space](https://www.instagram.com/cyber_mind_space)
- **LinkedIn:** [linkedin.com/in/almadadali](https://www.linkedin.com/in/almadadali/)
- **GitHub:** [github.com/ALMADADALI](https://github.com/ALMADADALI)

---

## Contributing

If you spot a broken link, want to suggest a clearer explanation for students, or have a high-quality lab resource to add, open an issue or pull request following the existing six-section roadmap template.

The career paths, AI security, and vulnerability research pages were partly inspired by the topics in [cybersecurity-career-roadmap](https://github.com/naemazam/cybersecurity-career-roadmap) (MIT License) and [Cybersecurity-Mastery-Roadmap](https://github.com/Hamed233/Cybersecurity-Mastery-Roadmap). The text here is our own.

If this repository helps your learning journey, consider starring it and sharing it with fellow students.
