# Security Fundamentals & Career

## Overview (In Plain English)

Before you touch a packet sniffer, write a script, or scan a server, you need the core mental models of cybersecurity. Without these fundamentals, beginners end up memorizing tool flags without understanding *what* they are protecting or *how* systems actually fail.

Think of cybersecurity like protecting a modern bank. You do not just buy one giant padlock for the front door. You verify who enters (authentication), limit which rooms each employee can open (authorization), keep security cameras watching (logging and monitoring), lock cash inside a vault even if someone breaks through the lobby (defense-in-depth), and practice what to do if an alarm goes off (incident response).

This roadmap gives you that big-picture map in plain English so every technical skill you learn next clicks into place immediately.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** None! This is **Step 1** of the [Foundations Roadmap](./README.md).
- **Tools Needed:** Just a web browser, a free [TryHackMe](https://tryhackme.com/) account, and a note-taking app (Obsidian, Notion, or plain Markdown files).
- **Mindset:** Focus on understanding *why* a rule or control exists before rushing into advanced hacking or defense tools.

---

## Step-by-Step Learning Path

Track your progress by checking off each item as you practice it.

### Phase 1: Core Security Principles & Trust Boundaries

- [ ] **Learn the CIA Triad** — Understand **Confidentiality** (only authorized people can read data, e.g., encryption and access lists), **Integrity** (data has not been secretly altered, e.g., hashes and digital signatures), and **Availability** (systems stay online and usable when needed, e.g., backups and redundancy).
- [ ] **Add Accountability & Non-Repudiation** — Learn why systems keep tamper-evident audit logs and cryptographic signatures so users cannot deny performing an action.
- [ ] **Separate Authentication (AuthN) from Authorization (AuthZ)** — AuthN answers *"Who are you?"* (passwords, hardware keys, biometrics). AuthZ answers *"What are you allowed to do?"* (read a file, delete a user, access `/admin`).
- [ ] **Understand MFA Strength** — Know why phishing-resistant hardware keys (FIDO2 / WebAuthn) beat authenticator apps (TOTP), and why both beat SMS text codes (which are vulnerable to SIM swapping).
- [ ] **Apply Access Control Models** — Compare **RBAC** (Role-Based Access Control, e.g., `Analyst` vs `Admin`), **ABAC** (Attribute-Based, e.g., department + device health), and **DAC/MAC** (file owner permissions vs strict system labels).
- [ ] **Master Least Privilege & Defense-in-Depth** — Give every user and program only the minimum access needed, and layer independent defenses (network firewall -> host EDR -> identity MFA -> app validation -> offline backups) so one mistake does not compromise the entire company.
- [ ] **Grasp Zero Trust** — Understand the shift from *"everything inside the office Wi-Fi is safe"* to *"never trust implicitly by network location; verify identity, device health, and permissions on every request."*

**You are ready to move on when...** you can look at any app or login screen and explain in plain words how it handles AuthN, AuthZ, and at least one layer each of Confidentiality, Integrity, and Availability.

### Phase 2: Threat Modeling & Attacker Frameworks

- [ ] **Practice the 4 Threat Modeling Questions** — On any system, practice asking: (1) What are we building? (2) What can go wrong? (3) What are we going to do about it? (4) Did our fix actually work?
- [ ] **Learn STRIDE** — Categorize threats into **S**poofing (faking identity), **T**ampering (modifying data), **R**epudiation (denying actions), **I**nformation Disclosure (data leaks), **D**enial of Service (crashing systems), and **E**levation of Privilege (becoming admin).
- [ ] **Understand the Risk Equation** — Use `Risk ≈ Threat × Vulnerability × Impact` to explain why a low-severity bug on an isolated test box matters far less than a critical bug on a public payment server.
- [ ] **Map the Cyber Kill Chain** — Follow the 7 stages of an intrusion: Reconnaissance -> Weaponization -> Delivery -> Exploitation -> Installation -> Command & Control (C2) -> Actions on Objectives.
- [ ] **Navigate MITRE ATT&CK** — Learn the difference between **Tactics** (*why* an attacker acts, like Initial Access or Persistence) and **Techniques** (*how* they do it, like Phishing or Scheduled Tasks).
- [ ] **Learn CVEs, CWEs, and CVSS** — Know that a **CVE** is a specific public vulnerability ID (e.g., `CVE-2021-44228`), a **CWE** is the root bug category (e.g., SQL Injection), and **CVSS** scores severity from `0.0` to `10.0`.

**You are ready to move on when...** you can pick a simple web app (like a school portal or note-taking site), draw its trust boundaries on paper, and list 3 concrete STRIDE threats against it.

### Phase 3: Career Tracks, Daily Realities & Safe Practice

- [ ] **Compare Core Security Roles** — Understand what people actually do day-to-day in each path:
  - **SOC Analyst / Blue Team:** Monitors SIEM alerts, investigates suspicious logins/processes, and contains incidents -> [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md)
  - **DFIR & Threat Hunter:** Investigates breaches using memory/disk forensics and hunts hidden attackers -> [Incident Response & DFIR](../Defensive%20Security/Incident-Response-and-DFIR.md)
  - **Cloud / Security / DevSecOps Engineer:** Hardens AWS/Azure/Linux/Kubernetes, manages IAM, and secures code pipelines -> [Cloud & Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md)
  - **GRC & Risk Analyst:** Builds security policies, audits compliance (ISO 27001, SOC 2, NIST CSF), and manages vendor risk -> [GRC, Risk & Compliance](../Defensive%20Security/GRC-Risk-and-Compliance.md)
  - **Penetration Tester / Red Teamer:** Simulates authorized attacks on web apps, networks, and Active Directory, and writes clear remediation reports -> [Offensive Security Roadmap](../Offensive%20Security/README.md)
- [ ] **Set Up Structured Note-Taking** — Create a clean folder structure (`Notes/Networking`, `Notes/Linux`, `Notes/Labs`) using Markdown so you never forget commands you already learned.
- [ ] **Understand Legal Authorization Rules** — Learn the difference between legal lab practice (TryHackMe, HackTheBox, your own local VMs, written-scope bug bounties) and illegal unauthorized scanning or testing.
- [ ] **Follow the 80/20 Study Rule** — Spend 80% of your study time hands-on in terminals, labs, and logs, and only 20% watching videos or reading theory.

**You are ready to move on when...** you have set up your Markdown notes, completed your first TryHackMe intro rooms, and picked a primary direction (Blue Team, Red Team, or Cloud/AppSec) to guide your long-term focus while finishing Foundations.

### Phase 4: Professional — Thinking Like a Security Professional

Tools change every year. Good judgment lasts for a whole career.

- [ ] Write a **threat model** for a real service you use: what matters, who could attack it, how, and what you would do first
- [ ] Compare **controls by cost and effect**, and accept that some risks are better accepted, shared, or avoided
- [ ] Study one **public breach report** each month and write down the first missed chance to stop it

**Portfolio Project:** Publish a three-page security review of a fictional small clinic: assets, threats, top five risks, a 90-day plan with a small budget, and what you chose not to do.

**You are ready to move on when...** you can present your plan in five minutes to someone who does not work in IT, and they can repeat the top risk and the first action.

---

## How to Do It (Hands-On Practice)

### Mini-Project 1: Threat Model Your Favorite App (30 Minutes)
Pick an everyday service (for example, a password manager, an e-commerce store, or a Discord-style chat app) and write a 1-page Markdown note answering:
1. **Assets:** What data does the attacker want most? (passwords, payment tokens, private messages)
2. **Entry Points:** Where does untrusted input enter? (login form, file upload, password reset, API)
3. **STRIDE Check:** Write one example for at least 4 of the 6 STRIDE categories.
4. **Controls:** Name one preventive control (blocks it) and one detective control (alerts you if it happens).

### Mini-Project 2: Look Up a Real CVE Safely
Practice researching public advisories without running any risky code:
```bash
# Search NVD/CVE details from your terminal using curl and jq (optional, or use nvd.nist.gov in a browser)
curl -s "https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2021-44228" | head -c 800
```
Read the description, check which software versions are affected, note the CWE category, and write down how defenders patched or mitigated it.

### TryHackMe Hands-On Rooms

1. **Onboarding & Core Security Concepts**
   - [Hello](https://tryhackme.com/room/hello) · [Welcome](https://tryhackme.com/room/welcome) · [Getting Started](https://tryhackme.com/room/gettingstarted)
   - [How to use TryHackMe](https://tryhackme.com/room/howtousetryhackme) · [Tutorial](https://tryhackme.com/room/tutorial) · [Beginner Path Intro](https://tryhackme.com/room/beginnerpathintro)
   - [Starting Out In Cyber Sec](https://tryhackme.com/room/startingoutincybersec) — Offensive vs defensive roles and day-to-day reality
   - [Introductory Researching](https://tryhackme.com/room/introtoresearch) — Effective documentation, CVE, and advisory research
2. **Principles & Methodologies**
   - [Principles of Security](https://tryhackme.com/room/principlesofsecurity) — CIA triad, privilege models, and security models
   - [Pentesting Fundamentals](https://tryhackme.com/room/pentestingfundamentals) · [Hacker Methodology](https://tryhackme.com/room/hackermethodology) — Attacker workflows explained clearly
   - [Physical Security Intro](https://tryhackme.com/room/physicalsecurityintro) — Tailgating, locks, hardware, and facility controls
   - [Basic Pentesting](https://tryhackme.com/room/basicpentestingjt) · [CC: Pen Testing](https://tryhackme.com/room/ccpentesting)
3. **Guided Multi-Topic Events (Broad Skill Builders)**
   - [Learn Cyber in 25 Days](https://tryhackme.com/room/learncyberin25days) · [25 Days of Christmas](https://tryhackme.com/room/25daysofchristmas)
   - [Advent of Cyber 2](https://tryhackme.com/room/adventofcyber2) · [Advent of Cyber 3](https://tryhackme.com/room/adventofcyber3)
   - [CyberWeek 2021](https://tryhackme.com/room/cyberweek2021) · [Hacker of the Hill](https://tryhackme.com/room/hackerofthehill)
   - [Tickets 1](https://tryhackme.com/room/tickets1) · [Tickets 2](https://tryhackme.com/room/tickets2)

---

## How NOT to Do It (Common Mistakes & Traps)

- **Tutorial Hell (Passive Watching):** Watching 40 hours of YouTube videos without opening a terminal gives you false confidence. Pause every 10 minutes and test what you just heard.
- **Skipping Foundations to Run Automated Scanners:** Running `nmap`, `sqlmap`, or Metasploit without knowing TCP, HTTP, or Linux permissions makes you helpless the moment a tool fails or produces false positives.
- **Scanning Targets You Do Not Own:** Never point port scanners, brute-forcers, or web fuzzers at websites, school portals, or company networks without explicit written permission. Even "just checking" can violate laws and get you banned or prosecuted.
- **Chasing "Hacker Movies" Over Reality:** Real security work is 80% reading logs, understanding configurations, writing clean notes/reports, and troubleshooting why something broke.
- **Collecting Certificates Without Skills:** Buying 5 beginner courses before building one working home lab or solving 20 hands-on rooms wastes time and money.

---

## Free Resources & Toolkit

| Resource / Tool | Purpose | Link / Where to Get It |
| :--- | :--- | :--- |
| **TryHackMe (Free Rooms)** | Guided browser-based beginner security labs | [tryhackme.com](https://tryhackme.com/) |
| **MITRE ATT&CK Matrix** | Real-world catalog of attacker tactics and techniques | [attack.mitre.org](https://attack.mitre.org/) |
| **NIST Cybersecurity Framework** | Plain industry blueprint for defensive controls | [nist.gov/cyberframework](https://www.nist.gov/cyberframework) |
| **CISA Known Exploited Vulnerabilities (KEV)** | Catalog of bugs actively abused in the real world | [cisa.gov/known-exploited-vulnerabilities-catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) |
| **Obsidian / Plain Markdown** | Organizing commands, walkthroughs, and notes | [obsidian.md](https://obsidian.md/) |

---

## How to Proceed Next

- **Next in Foundations:** Continue immediately to [Networking & Protocols](./Networking-and-Protocols.md) to learn how traffic actually moves across the wire.
- **Career & Cert Planning Later:** When you are ready to map out certifications and job prep, check [Certifications, Portfolio & Job Hunt](./Certifications-Portfolio-and-Job-Hunt.md).
- **Preview Your Future Tracks:**
  - Blue Team / SOC / DFIR -> [Defensive Security Roadmap](../Defensive%20Security/README.md)
  - Red Team / Pentesting -> [Offensive Security Roadmap](../Offensive%20Security/README.md)
  - Specialized Paths -> [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking](../Android%20Hacking/README.md) · [TryHackMe RoadMap](../TryHackMe%20RoadMap/README.md)
