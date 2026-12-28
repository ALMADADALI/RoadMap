# Certifications, Portfolio & Job Hunt

## Overview (In Plain English)

Knowing technical skills is only half of getting hired—the other half is **proving** you have those skills clearly and efficiently without burning $5,000 on random certifications or sending 300 generic resumes into a black hole.

Think of getting your first cybersecurity job like selling a house. Technical skills are the foundation and plumbing, **projects and writeups** are the photos showing the house actually looks great, **certifications** are the inspection stamp that gets HR/recruiters past keyword filters, and **networking/targeted applications** are how buyers actually find the listing.

This roadmap gives you an honest, beginner-to-job playbook: which certs actually matter for which role, how to build a standout GitHub portfolio, and how to avoid the expensive cert-collecting trap.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** [Security Fundamentals & Career](./Security-Fundamentals-and-Career.md) plus at least one core technical pillar ([Networking & Protocols](./Networking-and-Protocols.md) and [Linux & Windows Internals](./Linux-and-Windows-Internals.md)).
- **Tools Needed:** A free [GitHub](https://github.com/) account, a LinkedIn profile, and a clean resume document (Markdown, Word, or LaTeX).

---

## Step-by-Step Learning Path

### Phase 1: Choosing the Right Certification Tier (Without Overpaying)

Match your certification to the **exact job tier** you want—never buy certs out of panic:

- [ ] **Entry / IT & Security Baseline (Getting Past HR Filters):**
  - **CompTIA Network+ / Security+**: Widely recognized by HR and government/enterprise employers as proof you speak core networking and security vocabulary. (You do not need *both* if budget is tight—study Network+ material, then pay for **Security+** if your budget allows one.)
  - **ISC2 Certified in Cybersecurity (CC)**: Often offers free/low-cost entry exam promos for absolute beginners.
- [ ] **Blue Team / SOC / DFIR Practical Certs (Hands-On Proof):**
  - **BTL1 (Security Blue Team Level 1)**: 24-hour hands-on incident response/SIEM/phishing/forensics exam—respected by hiring managers for junior SOC roles.
  - **HTB CDSA (Certified Defensive Security Analyst)**: Deep, practical SOC/SIEM/DFIR exam from Hack The Box Academy; tough and well-regarded technically.
  - **CCD (Certified CyberDefender)**: Strong practical Blue Team exam covering DFIR, threat hunting, and perimeter defense.
- [ ] **Offensive / Pentesting Practical Certs (Hands-On Proof):**
  - **eJPT (INE Junior Penetration Tester)**: Accessible entry-level hands-on pentest cert for beginners validating basic enumeration and exploitation.
  - **PNPT (TCM Security Practical Network Penetration Tester)**: Realistic 5-day network + Active Directory pentest + professional report + live debrief.
  - **HTB CPTS (Certified Penetration Testing Specialist)**: Rigorous, deep 10-day pentesting & reporting exam (high technical respect, lower HR keyword volume than OSCP).
  - **OSCP (OffSec Certified Professional)**: Still the #1 HR keyword filter for commercial penetration testing jobs—best tackled *after* building solid foundations (or after eJPT/PNPT/CPTS).
- [ ] **Pick ONE Next Target Only** — Write down **one** cert aligned with your target role and budget. Ignore the other ten until you pass or decide against it.

**You are ready to move on when...** you have chosen one target role (e.g., Junior SOC Analyst, Junior Cloud Security, or Junior Pentester), checked 10 real job listings in your region, and selected at most **one** certification that actually appears in those listings.

### Phase 2: Building a High-Signal GitHub Portfolio & Writeups

Hiring managers love candidates who **show their work** cleanly:

- [ ] **Publish 3–5 Clean Lab / CTF Writeups** — Write clear, structured walkthroughs of retired TryHackMe/HackTheBox machines or Blue Team Sherlock/DFIR investigations. Explain *why* each step worked, not just screenshots of flags. *(Rule: NEVER publish spoilers for active/live exam or ongoing challenge machines!)*
- [ ] **Build 2–3 Practical Mini-Projects on GitHub** — Include clean `README.md` files with screenshots, setup steps, and usage examples:
  - *For Blue Team:* A home-lab SIEM/Sysmon detection repo with 5 custom Sigma rules + documentation of the simulated attack logs that triggered them, OR a Python IOC enrichment CLI.
  - *For Red Team / AppSec:* A clean Python recon/header-auditor script, or a custom PortSwigger/web vulnerability notes repo with remediation advice.
  - *For Cloud / DevSecOps:* A Terraform + Docker Compose lab repo showing hardened configs, Trivy scanning in GitHub Actions, and least-privilege IAM policies.
- [ ] **Write Like a Consultant, Not a Script Kiddie** — Practice writing a 1-page sample **Executive Summary + Technical Finding** (Impact, Reproduction Steps, Remediation) so employers see you can communicate with engineers and managers.

**You are ready to move on when...** your GitHub profile has a clean pinned overview, 2–3 original scripts or detection/hardening repos with solid `README.md` docs, and at least 3 well-written retired lab walkthroughs.

### Phase 3: Resume, Applications & Technical Interviews

- [ ] **Tailor a Clean 1-Page Resume** — Put **Hands-On Projects & Home Lab** near the top if you lack prior security job titles. Use action + result bullets (*"Built isolated 3-VM Windows AD + Wazuh lab to detect Kerberoasting and brute-force logons"* instead of *"Familiar with Wazuh"*).
- [ ] **Bridge Into Security via Adjacent Roles When Needed** — Remember that **IT Support / Sysadmin / Network Admin / Junior Developer / QA** roles are legitimate stepping stones into security if junior security openings are scarce in your city.
- [ ] **Practice Explaining Concepts Out Loud** — Rehearse answering classic interview questions in 60 seconds without jargon: *"Walk me through what happens when you type a URL in a browser,"* *"How do you investigate a suspicious phishing email?"* or *"Explain SQL Injection and how to fix it."*
- [ ] **Leverage Community & Warm Referrals** — Share what you are building politely on LinkedIn, attend local BSides / OWASP / DEF CON chapter meetups, and ask thoughtful questions instead of cold-spamming *"pls give job."*

**You are ready to move on when...** your 1-page resume links directly to your working GitHub portfolio, you can walk an interviewer through two projects you built yourself, and you are applying consistently with tailored resumes.

### Phase 4: Professional — Career Growth After the First Job

The second and third jobs depend on proof of impact. Choose advanced certifications for a role, not for a collection.

- [ ] Choose **one advanced certification** that matches your work, and check the provider's page before you pay, because exams change and retire (Microsoft retired AZ-500 in August 2026):
  - **Offensive:** [OSEP](https://www.offsec.com/courses/pen-300/) for evasion and mature networks, HTB CWEE for advanced web, CRTO for red team operations
  - **Defensive:** [SC-200](https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/) for Microsoft SOC work, GCIA for network analysis, GCFA for forensics, [GREM](https://www.giac.org/certifications/reverse-engineering-malware-grem/) for malware
  - **Cloud:** [CCSK](https://cloudsecurityalliance.org/education/ccsk) for vendor-neutral knowledge, [AWS Certified Security – Specialty](https://aws.amazon.com/certification/certified-security-specialty/) for AWS work
  - **AI:** [HTB COAE](https://www.hackthebox.com/blog/htb-coae-announcement) for offensive AI testing. This field is new, so projects still say more than certificates
  - **Leadership and audit:** [CISSP](https://www.isc2.org/certifications/cissp) and [CISA](https://www.isaca.org/credentialing/cisa). Both expect about five years of related work, so they are not beginner exams
- [ ] Keep a **results log** every month: the problem, what you did, and a number that changed (time saved, alerts removed, risks closed)
- [ ] Practice **senior interviews**: a system design question, a past incident, a disagreement with a team, and a decision you would change

**Portfolio Project:** Write three one-page case studies from your labs or work (with private details removed): situation, options, decision, result, and lesson.

**You are ready to move on when...** you can answer any senior interview question with a real case study, and explain what you would do differently today. See [Career Paths by Role](./Career-Paths-by-Role.md) for a full plan for each job.

---

## How to Do It (Hands-On Practice)

### Safe Portfolio Repo Starter Structure
Create a clean portfolio repository locally and push it to GitHub:

```bash
# Initialize a clean, well-organized security portfolio repository
mkdir cyber-portfolio && cd cyber-portfolio
git init
mkdir -p writeups/retired-labs projects/ioc-checker detections/sigma-rules home-lab
cat <<'EOF' > README.md
# Cybersecurity Portfolio

Hands-on labs, detection rules, security automation scripts, and home-lab documentation.

## Highlighted Projects
- **Home Lab Architecture (`home-lab/`)** — Isolated VirtualBox network with Kali, Ubuntu, Windows AD, and log forwarding.
- **Python IOC Enrichment CLI (`projects/ioc-checker/`)** — Queries public threat feeds and formats JSON/CSV triage reports.
- **Detection Rules (`detections/sigma-rules/`)** — Custom Sigma/YARA rules validated against simulated attack telemetry.
EOF
git add README.md && git commit -m "Initialize portfolio structure"
```

### Mini-Project: The "10 Job Postings" Reality Check
1. Open LinkedIn, Indeed, or local job boards and collect **10 entry-level security postings** (e.g., Junior SOC Analyst, Security Operations Intern, Junior Pentester).
2. Tally the top 5 tools, protocols, and certifications that appear most often.
3. Compare that tally against your [Foundations Roadmap](./README.md) progress and adjust your next 30 days of study to close the biggest real-world gap first.

### TryHackMe Hands-On Rooms
- [Starting Out In Cyber Sec](https://tryhackme.com/room/startingoutincybersec) — Realistic breakdown of offensive vs defensive job roles
- [Introductory Researching](https://tryhackme.com/room/introtoresearch) — Research skills used daily on the job
- [Beginner Path Intro](https://tryhackme.com/room/beginnerpathintro) — Structured skill-building mindset
- [Learn Cyber in 25 Days](https://tryhackme.com/room/learncyberin25days) · [Advent of Cyber 2](https://tryhackme.com/room/adventofcyber2) · [Advent of Cyber 3](https://tryhackme.com/room/adventofcyber3) — Broad multi-domain challenge rooms great for practicing clean writeups

---

## How NOT to Do It (Common Mistakes & Traps)

- **The Cert-Collecting Trap:** Stacking 6 beginner certificates while unable to explain TCP handshakes, write a basic script, or read a Windows Event Log will fail every technical interview. Skills first; **1–2 strategic certs** second.
- **Expecting "Entry-Level" Security Without IT/OS/Network Basics:** Cybersecurity secures IT systems. If you skip networking, Linux, and Windows, "entry-level" roles feel impossible. Finish the Foundations track properly.
- **Publishing Spoilers for Live Challenges or Exams:** Posting writeups for active HackTheBox machines, active labs, or certification exams violates platform rules and can get certifications revoked.
- **Copy-Pasting AI or Someone Else's GitHub Repo as Your Own:** Interviewers will ask you *how line 24 of your own script works*. Only put work on your resume that you built, modified, and can explain line-by-line.
- **Burning Out With 12-Hour Study Binges:** 1–2 focused hours a day for 6 months beats 14 hours on a weekend followed by quitting for three weeks.

---

## Free Resources & Toolkit

| Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Paul Jerimy Security Cert Roadmap** | Visual map comparing certs across domains & difficulty | [pauljerimy.com/security-certification-roadmap](https://pauljerimy.com/security-certification-roadmap/) |
| **TryHackMe / HackTheBox / LetsDefend** | Hands-on blue and red lab platforms | [tryhackme.com](https://tryhackme.com/) · [hackthebox.com](https://www.hackthebox.com/) |
| **PortSwigger Web Security Academy** | 100% free web security labs for AppSec & Pentest portfolios | [portswigger.net/web-security](https://portswigger.net/web-security) |
| **BSides & Local OWASP Chapters** | Free/low-cost local conferences for real networking | [bsides.org](https://bsides.org/) · [owasp.org](https://owasp.org/) |
| **GitHub Pages / Markdown** | Free hosting for your technical blog and writeups | [pages.github.com](https://pages.github.com/) |

---

## How to Proceed Next

- **Review Foundations:** Double-check any gaps across the [Foundations Roadmap](./README.md).
- **Specialize on Blue Team:** Start with [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md) or [Incident Response & DFIR](../Defensive%20Security/Incident-Response-and-DFIR.md).
- **Specialize on Red Team:** Start with [Reconnaissance & Footprinting](../Offensive%20Security/Reconnaissance-and-Footprinting.md), [Web Application Security](../Offensive%20Security/Web-Application-Security.md), and [HackTheBox Roadmap](../Offensive%20Security/HackTheBox-Roadmap.md).
