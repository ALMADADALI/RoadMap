# Defensive Security Roadmap

A plain-English, practitioner-grade progression across all 16 Blue Team domains—from SOC monitoring, DFIR, packet forensics, and malware reversing to identity defense, email security, vulnerability management, EDR/Sysmon, Kubernetes hardening, threat intelligence, AppSec, AI security, and GRC. Built as the defensive counterpart to [Offensive Security](../Offensive%20Security/README.md) on top of the [Foundations](../Foundations/README.md) track.

---

## Defensive Domains

### Core Operations, Forensics & Detection
| # | Domain | Core Focus | Key Labs & Frameworks |
| :--- | :--- | :--- | :--- |
| 1 | [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) | Tier 1–3 workflows, log pipelines, Splunk/Elastic/Wazuh, triage playbooks, rule tuning | `bpsplunk`, `btmisp`, `investigatingwindows` |
| 2 | [Incident Response & DFIR](./Incident-Response-and-DFIR.md) | PICERL lifecycle, EVTX/Sysmon/Registry/Prefetch, Volatility memory, disk timelines, ransomware | `forensics`, `memoryforensics`, `bpvolatility`, `autopsy2ze0` |
| 3 | [Network Defense & PCAP Analysis](./Network-Defense-and-PCAP-Analysis.md) | Wireshark/TShark, Zeek/Suricata/Snort, IDS/IPS & WAF tuning, C2/beaconing & DNS tunneling | `tshark`, `h4cked`, `c2carnage`, `overpass2hacked` |
| 4 | [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md) | Static/dynamic triage, PE/ELF internals, Ghidra/IDA/x64dbg, sandboxing, unpacking, YARA | `malmalintroductory`, `basicmalwarere`, `ccghidra2`, `ccradare` |
| 5 | [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md) | MITRE ATT&CK mapping, hypothesis hunting, Sigma, YARA, Osquery/Sysmon, CTI & purple teaming | `mitre`, `yara`, `meltdownexplained`, `btmisp` |
| 6 | [Digital Forensics: Memory & Disk](./Digital-Forensics-Memory-and-Disk.md) | Order of volatility, disk imaging & chain of custody, Volatility 3 RAM analysis, MFT/Amcache/Registry, Eric Zimmerman tools & Autopsy | `memoryforensics`, `bpvolatility`, `autopsy2ze0` |
| 7 | [Threat Intelligence & MITRE ATT&CK](./Threat-Intelligence-and-MITRE-ATTACK.md) | Strategic/Operational/Tactical CTI, Cyber Kill Chain & Diamond Model, ATT&CK Navigator, MISP/OpenCTI, Sigma/YARA | `mitre`, `btmisp`, `yara` |

### Endpoint, Identity, Email & Infrastructure Defense
| # | Domain | Core Focus | Key Labs & Frameworks |
| :--- | :--- | :--- | :--- |
| 8 | [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md) | EDR telemetry & hooking concepts, Sysmon modular configs, Windows Event Forwarding, Linux `auditd`, Wazuh & Velociraptor | `investigatingwindows`, Sysmon, Velociraptor |
| 9 | [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md) | AD Tiering model, PAWs, Kerberos/NTLM/ADCS hardening, MFA/FIDO2, Conditional Access, PingCastle & BloodHound for defenders | Active Directory Defense, PingCastle, FIDO2 |
| 10 | [Email Security & Phishing Defense](./Email-Security-and-Phishing-Defense.md) | SPF/DKIM/DMARC/BIMI deployment, email header forensics, URL/attachment sandboxing, BEC triage, user reporting | Email Forensics, DMARC, Phishing Triage |
| 11 | [Vulnerability Management & Patching](./Vulnerability-Management-and-Patching.md) | Asset discovery, credentialed vs. unauthenticated scanning, OpenVAS/Nuclei/Trivy, CVSS + EPSS + CISA KEV, SLAs & exceptions | `openvas`, `rpnessusredux`, CISA KEV |
| 12 | [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) | Zero Trust, IAM least privilege, CloudTrail/GuardDuty, CIS Benchmarks, OS & container hardening | `openvas`, `rpnessusredux`, `kuberneteschalltdi2020` |
| 13 | [Kubernetes & Container Security](./Kubernetes-and-Container-Security.md) | Minimal base images, Trivy/Grype, Pod Security Standards, non-root & read-only rootfs, RBAC, NetworkPolicies, Falco runtime alerts | `kuberneteschalltdi2020`, Trivy, `kube-bench`, Falco |

### Application Security & Governance
| # | Domain | Core Focus | Key Labs & Frameworks |
| :--- | :--- | :--- | :--- |
| 14 | [AppSec & DevSecOps](./AppSec-and-DevSecOps.md) | Secure SDLC, STRIDE, SAST/DAST/SCA, secret scanning, SBOM/supply chain, security headers, code fixes | `owasptop10`, `learnowaspzap`, `githappens` |
| 15 | [GRC, Risk & Compliance](./GRC-Risk-and-Compliance.md) | ISO 27001, NIST CSF 2.0/800-53, SOC 2, GDPR/HIPAA/PCI, risk registers, evidence automation, BCP/DR | `iso27001`, `principlesofsecurity` |
| 16 | [AI & LLM Security](./AI-and-LLM-Security.md) | OWASP LLM Top 10, prompt injection, agent permissions, RAG safety, AI red teaming, governance | PortSwigger LLM labs, Gandalf, MITRE ATLAS |

---

## Recommended Learning Paths by Role

- **SOC Analyst (Tier 1 -> Tier 2)**: [Networking & Protocols](../Foundations/Networking-and-Protocols.md) -> [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) -> [Email Security & Phishing Defense](./Email-Security-and-Phishing-Defense.md) -> [Network Defense & PCAP Analysis](./Network-Defense-and-PCAP-Analysis.md) -> [Incident Response & DFIR](./Incident-Response-and-DFIR.md)
- **DFIR / Malware Analyst**: [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) -> [Incident Response & DFIR](./Incident-Response-and-DFIR.md) -> [Digital Forensics: Memory & Disk](./Digital-Forensics-Memory-and-Disk.md) -> [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md) -> [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md)
- **Detection Engineer / Threat Hunter**: [Programming & Scripting](../Foundations/Programming-and-Scripting.md) -> [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) -> [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md) -> [Threat Intelligence & MITRE ATT&CK](./Threat-Intelligence-and-MITRE-ATTACK.md) -> [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md)
- **Infrastructure / Identity / Cloud Security Engineer**: [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md) -> [Vulnerability Management & Patching](./Vulnerability-Management-and-Patching.md) -> [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) -> [Kubernetes & Container Security](./Kubernetes-and-Container-Security.md)
- **AI Security Engineer**: [AppSec & DevSecOps](./AppSec-and-DevSecOps.md) -> [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md) -> [AI & LLM Security](./AI-and-LLM-Security.md)
- **AppSec / DevSecOps / GRC**: [AppSec & DevSecOps](./AppSec-and-DevSecOps.md) -> [Kubernetes & Container Security](./Kubernetes-and-Container-Security.md) -> [GRC, Risk & Compliance](./GRC-Risk-and-Compliance.md)

For job titles, projects, and certificates, see [Career Paths by Role](../Foundations/Career-Paths-by-Role.md).

---

## Cross-Links

- [Foundations Roadmap](../Foundations/README.md) — Core networking, OS internals, scripting, crypto, and career prep
- [Offensive Security Roadmap](../Offensive%20Security/README.md) — Learn attacker tradecraft to build stronger detections
- [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Threat intelligence, breach/leak hunting, and domain/IP attribution
- [TryHackMe RoadMap](../TryHackMe%20RoadMap/README.md) — Full index of TryHackMe room categories
