# Career Paths by Role

## Overview (In Plain English)

"Cybersecurity" is not one job. A SOC analyst, a cloud engineer, and an auditor can work in the same company and share almost no daily tasks.

This page helps you choose **one role**, then gives you the exact order of roadmaps, the project that proves your skill, and the certificates that fit. You can change direction later, because the Foundations are the same for every role.

---

## Before You Start (Prerequisites)

- Read [Security Fundamentals & Career](./Security-Fundamentals-and-Career.md)
- Finish [Networking & Protocols](./Networking-and-Protocols.md) and [Linux & Windows Internals](./Linux-and-Windows-Internals.md), or study them at the same time
- Look at ten real job ads in your country. They are a better guide than any roadmap, including this one

---

## Choose Your Role

| If you enjoy... | Look at | Typical first job |
| :--- | :--- | :--- |
| Solving puzzles from evidence, working as a team | SOC Analyst | Junior SOC Analyst, IT support with security tasks |
| Finding the full story after an attack | Incident Responder | SOC Analyst, then a move to DFIR |
| Writing code that catches attackers | Detection Engineer | SOC Analyst or developer |
| Breaking things, then explaining how to fix them | Penetration Tester | Junior Pentester, or IT and SOC work first |
| Web apps and code | Application Security Engineer | Developer, QA, or junior AppSec |
| Automation and cloud platforms | Cloud Security Engineer | Cloud, DevOps, or system administrator |
| Taking programs apart in detail | Malware Analyst or Researcher | SOC Analyst, developer, or research intern |
| New technology and changing rules | AI Security Engineer | AppSec, ML engineer, or pentester |
| Clear writing, planning, and working with people | GRC Analyst | GRC, audit, or compliance assistant |
| Planning and thinking like a real attacker | Red Team Operator | Pentester first. This is rarely a first job |

---

## Career Tracks

Finish the [Foundations](./README.md) first. Then follow the order below. In each roadmap, complete Phases 1 to 3 before you go to the next one. Return for **Phase 4** in your main subject.

### SOC Analyst
1. **Learn:** [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md) -> [Endpoint Security, EDR & Sysmon](../Defensive%20Security/Endpoint-Security-EDR-and-Sysmon.md) -> [Email Security & Phishing Defense](../Defensive%20Security/Email-Security-and-Phishing-Defense.md) -> [Network Defense & PCAP Analysis](../Defensive%20Security/Network-Defense-and-PCAP-Analysis.md)
2. **Prove it:** Publish three full investigations from practice labs, each with a timeline, a verdict, and a next step.
3. **Certificates:** Security+, then BTL1 or HTB CDSA. SC-200 if local employers use Microsoft tools.
4. **Next step:** Detection Engineer, Incident Responder, or SOC Lead.

### Incident Responder and Forensic Analyst
1. **Learn:** [Incident Response & DFIR](../Defensive%20Security/Incident-Response-and-DFIR.md) -> [Digital Forensics: Memory & Disk](../Defensive%20Security/Digital-Forensics-Memory-and-Disk.md) -> [Malware Analysis & Reverse Engineering](../Defensive%20Security/Malware-Analysis-and-Reverse-Engineering.md) -> [Cloud & Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md)
2. **Prove it:** Solve a public forensic image and publish a report that a manager can read.
3. **Certificates:** BTL1 or CCD, then GCFA if an employer pays for it.
4. **Next step:** Senior responder, incident commander, or forensic consultant.

### Detection Engineer and Threat Hunter
1. **Learn:** [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md) -> [Threat Intelligence & MITRE ATT&CK](../Defensive%20Security/Threat-Intelligence-and-MITRE-ATTACK.md) -> [Threat Hunting & Detection Engineering](../Defensive%20Security/Threat-Hunting-and-Detection-Engineering.md) -> [Programming & Scripting](./Programming-and-Scripting.md) (Phase 4)
2. **Prove it:** Publish a detection repo with tests that run by themselves on every change.
3. **Certificates:** HTB CDSA. A public repo of tested rules says more than most exams here.
4. **Next step:** Senior detection engineer, threat research, or security data engineering.

### Penetration Tester
1. **Learn:** [Reconnaissance and Footprinting](../Offensive%20Security/Reconnaissance-and-Footprinting.md) -> [Web Application Security](../Offensive%20Security/Web-Application-Security.md) -> [Privilege Escalation](../Offensive%20Security/Privilege-Escalation.md) -> [Active Directory and Windows Attacks](../Offensive%20Security/Active-Directory-and-Windows-Attacks.md) -> [Pentest Reporting](../Offensive%20Security/Pentest-Reporting-and-Client-Communication.md)
2. **Prove it:** Publish one client-quality report from a retired lab. Hiring managers read reports more than flags.
3. **Certificates:** eJPT or PNPT to start, then CPTS or OSCP. Check which one your local job ads ask for.
4. **Next step:** Senior tester, red team, AppSec, or your own consulting work.

### Red Team Operator
1. **Learn:** Complete the Penetration Tester track -> [Network Pentesting and Pivoting](../Offensive%20Security/Network-Pentesting-and-Pivoting.md) -> [Red Teaming and Evasion](../Offensive%20Security/Red-Teaming-and-Evasion.md) -> [Threat Hunting & Detection Engineering](../Defensive%20Security/Threat-Hunting-and-Detection-Engineering.md)
2. **Prove it:** Publish a purple team exercise from your lab that shows each attack step beside its detection.
3. **Certificates:** OSCP or CPTS first, then CRTO or OSEP.
4. **Next step:** Red team lead or adversary emulation specialist.

### Application Security Engineer
1. **Learn:** [Web Application Security](../Offensive%20Security/Web-Application-Security.md) -> [API and GraphQL Hacking](../Offensive%20Security/API-and-GraphQL-Hacking.md) -> [Source Code Review](../Offensive%20Security/Source-Code-Review-for-Pentesters.md) -> [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md)
2. **Prove it:** Fix real security bugs in open-source projects and link to the accepted pull requests.
3. **Certificates:** BSCP or HTB CWES. Good code and clear reviews matter more.
4. **Next step:** Product security lead, security architect, or [AI Security](../Defensive%20Security/AI-and-LLM-Security.md).

### Cloud Security Engineer
1. **Learn:** [Git, Docker & Cloud Basics](./Git-Docker-and-Cloud-Basics.md) -> [Cloud & Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md) -> [Identity & Access Management Defense](../Defensive%20Security/Identity-and-Access-Management-Defense.md) -> [Kubernetes & Container Security](../Defensive%20Security/Kubernetes-and-Container-Security.md) -> [Cloud and Container Offensive Security](../Offensive%20Security/Cloud-and-Container-Offensive.md)
2. **Prove it:** Publish a Terraform landing zone with guardrails, and show an attack that fails against it.
3. **Certificates:** One associate certificate for your main cloud, then its security certificate. CCSK for general knowledge.
4. **Next step:** Cloud security architect or platform security lead.

### Malware Analyst and Vulnerability Researcher
1. **Learn:** [Programming & Scripting](./Programming-and-Scripting.md) (C and Python) -> [Malware Analysis & Reverse Engineering](../Defensive%20Security/Malware-Analysis-and-Reverse-Engineering.md) -> [Exploit Development and Binary Exploitation](../Offensive%20Security/Exploit-Dev-and-Binary-Exploitation.md) -> [Vulnerability Research and Disclosure](../Offensive%20Security/Vulnerability-Research-and-Disclosure.md)
2. **Prove it:** Publish a root cause analysis of a fixed CVE, or a full report on an old malware family.
3. **Certificates:** GREM or OSED if an employer pays. Published research is the real certificate.
4. **Next step:** Threat research, product security, or an academic path.

### AI Security Engineer
1. **Learn:** [Web Application Security](../Offensive%20Security/Web-Application-Security.md) -> [API and GraphQL Hacking](../Offensive%20Security/API-and-GraphQL-Hacking.md) -> [AI & LLM Security](../Defensive%20Security/AI-and-LLM-Security.md) -> [Identity & Access Management Defense](../Defensive%20Security/Identity-and-Access-Management-Defense.md)
2. **Prove it:** Publish the safe and unsafe help desk agent from the AI & LLM Security portfolio project.
3. **Certificates:** The field is new. HTB COAE covers offensive AI testing, but a strong project is worth more today.
4. **Next step:** AI red team lead, AI platform security, or AI governance.

### GRC Analyst
1. **Learn:** [GRC, Risk & Compliance](../Defensive%20Security/GRC-Risk-and-Compliance.md) -> [Vulnerability Management & Patching](../Defensive%20Security/Vulnerability-Management-and-Patching.md) -> [Identity & Access Management Defense](../Defensive%20Security/Identity-and-Access-Management-Defense.md) -> [Cloud & Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md) (Phase 1)
2. **Prove it:** Publish a risk register, one policy, and a one-page board summary for a fictional company.
3. **Certificates:** Security+ or an ISO 27001 course to start. CISA and CISSP expect years of related work.
4. **Next step:** Risk manager, auditor, privacy specialist, or security manager.

---

## A 12-Month Plan (About 10 Hours a Week)

This is an estimate, not a promise. If you already work in IT, you can go faster. If you have less time, keep the order and take longer.

| Months | Focus | What you should have at the end |
| :--- | :--- | :--- |
| 1–3 | Networking, Linux, Windows, and a home lab | A working lab, a network diagram, and daily notes |
| 4–5 | Scripting, web basics, and Git | Two small tools on GitHub with clear READMEs |
| 6–8 | First two roadmaps of your track, Phases 1 to 3 | Three published writeups |
| 9–10 | Rest of your track, and one entry certificate if job ads ask for it | A certificate or a stronger project |
| 11–12 | One Phase 4 portfolio project, CV, and interviews | One project you can explain for 20 minutes, and regular applications |

**Weekly rhythm:** 6 hours of labs, 2 hours of reading, 1 hour of writing, and 1 hour of review.

---

## How to Judge Your Own Portfolio Project

Give each line 0, 1, or 2 points. Publish at 8 or more.

| Question | 0 points | 2 points |
| :--- | :--- | :--- |
| **Is the problem clear?** | "I installed a tool" | One sentence about who has the problem and why it matters |
| **Can someone repeat it?** | Screenshots only | Steps, versions, and code that work on a clean computer |
| **Is there proof?** | "It works" | Tests, logs, or results from before and after |
| **Are the limits honest?** | None listed | You say what failed and what you did not test |
| **Is it easy to read?** | One long page of notes | A short summary first, then the details |
| **Is it safe to share?** | Contains secrets, client data, or live lab answers | Checked, cleaned, and allowed by the platform rules |

---

## How NOT to Do It (Mistakes & Traps)

- **Following three tracks at once:** Choose one for six months. You will learn more by finishing than by comparing.
- **Copying a portfolio project:** Interviewers ask why you made each decision. Change the problem and make it yours.
- **Waiting until you feel ready:** Apply when you meet about half of the requirements, and learn from each interview.
- **Trusting salary screenshots:** Pay depends on country, city, and company. Check local job ads and official statistics.
- **Ignoring nearby jobs:** IT support, networking, development, and audit are real ways into security.

---

## Free Resources

| Resource | Purpose | Link |
| :--- | :--- | :--- |
| **NICE Framework** | Official list of security work roles, tasks, and skills | [niccs.cisa.gov](https://niccs.cisa.gov/tools/nice-framework) |
| **CyberSeek** | Career map with job data for the United States | [cyberseek.org](https://www.cyberseek.org/pathway.html) |
| **CyberDefenders** | Blue team practice labs | [cyberdefenders.org](https://cyberdefenders.org/) |
| **LetsDefend** | Simulated SOC practice | [letsdefend.io](https://letsdefend.io/) |

---

## How to Proceed Next

- Prepare your CV and applications with [Certifications, Portfolio & Job Hunt](./Certifications-Portfolio-and-Job-Hunt.md)
- Start your track in [Defensive Security](../Defensive%20Security/README.md) or [Offensive Security](../Offensive%20Security/README.md)
- Practice every week with the [TryHackMe Roadmap](../TryHackMe%20RoadMap/README.md)
