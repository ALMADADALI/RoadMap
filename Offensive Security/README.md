# Offensive Security Roadmap

A structured, end-to-end learning path for offensive security, penetration testing, exploit development, cloud/container attacks, and red team operations. Each module progresses from **Beginner** to **Intermediate**, **Advanced**, and **Professional** in plain English—with step-by-step checklists, **"Done When"** milestones, practical lab playbooks, TryHackMe/HTB/PortSwigger mappings, and strict authorized-only guardrails.

> **Scope & Authorization:** All techniques, tools, and labs documented here are intended **strictly** for authorized penetration tests, isolated home labs, CTFs, and defensive research. Never test systems without explicit written permission.

---

## Prerequisites: Foundations First

Before diving into offensive tooling, make sure you are comfortable with core networking, Linux/Windows OS internals, scripting, and cryptography from the [Foundations Roadmap](../Foundations/README.md):

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md)
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md)
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md)
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md)
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md)

---

## Core Domain Roadmaps

| # | Track | Focus Areas |
| --- | --- | --- |
| 1 | [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) | Passive/active recon, OSINT, DNS/subdomain enumeration, port scanning, service fingerprinting |
| 2 | [Web Application Security](Web-Application-Security.md) | OWASP Top 10, HTTP/Burp proxy mastery, Auth/JWT, SQLi, XSS, CSRF/CORS, SSRF, XXE, Deserialization |
| 3 | [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) | AD architecture, BloodHound, Kerberoasting, AS-REP Roasting, PtH/PtT, ADCS, delegation, lateral movement |
| 4 | [Privilege Escalation](Privilege-Escalation.md) | Linux (SUID, sudo, capabilities, cron, kernel, hijacking) & Windows (services, tokens, registry, UAC, DLLs) |
| 5 | [Exploit Development and Binary Exploitation](Exploit-Dev-and-Binary-Exploitation.md) | x86/x64 assembly, calling conventions, stack/heap overflows, format strings, ROP, mitigations, fuzzing |
| 6 | [Wireless, IoT, and Hardware Hacking](Wireless-IoT-and-Hardware.md) | 802.11 WPA2/WPA3/PMKID, Evil Twin, BLE, RF/SDR, firmware extraction, UART/JTAG/SPI, ICS/OT |
| 7 | [Cloud and Container Offensive Security](Cloud-and-Container-Offensive.md) | AWS/Azure/GCP IAM attack paths, IMDS SSRF, storage misconfigs, Docker escapes, Kubernetes RBAC, CI/CD |
| 8 | [Red Teaming and Evasion](Red-Teaming-and-Evasion.md) | Red team lifecycle, initial access, phishing, C2 architecture, AV/EDR/AMSI/ETW concepts, pivoting, reporting |

---

## Specialized Offensive Playbooks

| # | Specialized Track | Focus Areas |
| --- | --- | --- |
| 9 | [API and GraphQL Hacking](API-and-GraphQL-Hacking.md) | OWASP API Top 10, BOLA/IDOR, BFLA, Mass Assignment, GraphQL introspection/batching, OAuth2/JWT, Postman & Burp workflows |
| 10 | [Bug Bounty Methodology](Bug-Bounty-Methodology.md) | Target selection, strict scope reading, manual recon, low-hanging vs. high-impact bugs, clean PoC reports, avoiding bans |
| 11 | [Social Engineering and Phishing Simulation](Social-Engineering-and-Phishing-Simulation.md) | Authorized awareness simulations only: OSINT pretexts, SPF/DKIM/DMARC gaps, Gophish lab concepts, metrics & legal boundaries |
| 12 | [Mobile App Pentesting (iOS and Android)](Mobile-App-Pentesting-iOS-and-Android.md) | Lab setup, ADB/APKTool/JADX/MobSF, Frida dynamic hooking basics, SSL pinning & root/jailbreak detection concepts, iOS IPA basics |
| 13 | [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md) | White-box auditing: sources & sinks in Python/JS/PHP/Java/Go, Semgrep, auth/deserialization/SQLi in code, reading open-source repos |
| 14 | [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md) | Internal network enumeration, Responder/LLMNR/NBT-NS, MITM6/NTLM relay concepts, SSHuttle/Chisel/Ligolo-ng pivoting, subnet mapping |
| 15 | [Password Cracking and Credential Attacks](Password-Cracking-and-Credential-Attacks.md) | Hash identification, Hashcat & John the Ripper, rules & masks, custom wordlists (CeWL), spraying vs. lockout safety |
| 16 | [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md) | Executive summary vs. technical findings, CVSS v3.1/v4, reproducible PoCs, business impact, remediation, retesting & debriefs |
| 19 | [Vulnerability Research and Disclosure](Vulnerability-Research-and-Disclosure.md) | Patch diffing, target selection, variant analysis, fuzzing, root cause analysis, CVE requests, coordinated disclosure |

---

## Platform Progression Tracks

| # | Platform Track | Focus Areas |
| --- | --- | --- |
| 17 | [HackTheBox Roadmap](HackTheBox-Roadmap.md) | Starting Point, Easy -> Insane machines, AD/Web/Reversing tracks, Pro Labs, CPTS / CWES / CAPE prep |
| 18 | [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md) | Complete Web Security Academy progression (Apprentice -> Practitioner -> Expert) and BSCP exam prep |

---

## Recommended Learning Sequence

1. **Start with Recon & Web Foundations:** Complete [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) alongside [Web Application Security](Web-Application-Security.md), [API and GraphQL Hacking](API-and-GraphQL-Hacking.md), and Apprentice labs in [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md).
2. **Build Host Exploitation & Escalation Skills:** Work through [Privilege Escalation](Privilege-Escalation.md) and [Password Cracking and Credential Attacks](Password-Cracking-and-Credential-Attacks.md) on both Linux and Windows before tackling unguided CTFs.
3. **Master Enterprise Networks & Pivoting:** Progress into [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md), [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md), and [Red Teaming and Evasion](Red-Teaming-and-Evasion.md).
4. **Specialize & Deliver Real Value:** Branch into [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md), [Bug Bounty Methodology](Bug-Bounty-Methodology.md), [Mobile App Pentesting (iOS and Android)](Mobile-App-Pentesting-iOS-and-Android.md), [Exploit Development and Binary Exploitation](Exploit-Dev-and-Binary-Exploitation.md), [Wireless, IoT, and Hardware Hacking](Wireless-IoT-and-Hardware.md), [Cloud and Container Offensive Security](Cloud-and-Container-Offensive.md), or [Social Engineering and Phishing Simulation](Social-Engineering-and-Phishing-Simulation.md)—and polish delivery with [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md) while validating hands-on skills in [HackTheBox Roadmap](HackTheBox-Roadmap.md).

---

## Cross-Repository Links

- [Main Repository Index](../README.md)
- [Foundations Roadmap](../Foundations/README.md) — Core networking, OS internals, scripting, and cryptography prerequisites
- [Defensive Security Roadmap](../Defensive%20Security/README.md) — SOC, DFIR, detection engineering, AppSec, and hardening counterparts
- [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Deep-dive open-source intelligence modules and tools
- [Android Hacking Guide](../Android%20Hacking/README.md) — Mobile OS internals, APK reversing, rooting, and kernel exploitation
- [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md) — Full categorized TryHackMe room directory
- [Pentest Book](https://pentestbook.six2dez.com/) & [HighOn.Coffee Pentest Cheat Sheet](https://highon.coffee/blog/penetration-testing-tools-cheat-sheet/)
