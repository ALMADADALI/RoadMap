# Threat Intelligence & MITRE ATT&CK

## Overview (In Plain English)

Without **Cyber Threat Intelligence (CTI)**, security teams play blind whack-a-mole—chasing every noisy alert equally while missing the specific attackers who actually target their industry. CTI turns scattered clues (malicious domains, attacker playbooks, phishing lures, malware behaviors) into **decisions**: *what to block today, what to hunt this week, and where to invest next quarter.*

Think of **MITRE ATT&CK** as a universal **periodic table of attacker behavior**. Instead of arguing over different vendor names for the same attack, every defender can point to `T1003.001` (OS Credential Dumping: LSASS Memory) or `T1566.001` (Phishing: Spearphishing Attachment) and immediately know how it works, which logs catch it, and how to test defenses against it. This roadmap teaches you the three levels of CTI, the Cyber Kill Chain & Diamond Model, how to map coverage in ATT&CK Navigator, how to manage feeds in **MISP** and **OpenCTI**, and how to convert raw threat intel into lasting **Sigma** and **YARA** detections.

---

## Before You Start (Prerequisites)

Build familiarity with core attack concepts, SIEM logs, and basic YAML/JSON formats first:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Threats vs. vulnerabilities vs. risk, and the CIA triad
- [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) — How alerts, log sources, and IOC lookups work inside a SIEM
- [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md) — Basics of Sigma, YARA, and writing behavioral rules
- [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Open-source intelligence gathering on domains, IPs, and infrastructure

---

## Step-by-Step Learning Path

Great CTI teams focus far more on **how attackers behave** than on ephemeral IP addresses that expire in 24 hours.

### Phase 1: CTI Fundamentals, Frameworks & the Pyramid of Pain

Learn to separate high-value behavioral intelligence from noisy, short-lived indicators.

- [ ] Master the **Three Levels of Threat Intelligence**:
  - **Strategic** (for executives/board): *"Which threat actors target healthcare, and what is our biggest business risk?"*
  - **Operational** (for IR/hunting leads): *"What campaign, infrastructure, and initial access vector is this ransomware group using right now?"*
  - **Tactical** (for SOC/detections): *"What specific hashes, C2 domains, Sigma behaviors, and YARA patterns should we alert on?"*
- [ ] Learn the **Intelligence Lifecycle**: Direction (Requirements) -> Collection -> Processing -> Analysis -> Dissemination -> Feedback
- [ ] Memorize **David Bianco's Pyramid of Pain** (from easiest for attackers to change -> hardest):
  1. Hash Values (trivial — 1 byte change breaks it)
  2. IP Addresses (easy)
  3. Domain Names (simple)
  4. Network / Host Artifacts (annoying)
  5. Tools (challenging)
  6. **TTPs — Tactics, Techniques & Procedures** (**Tough!** — forces attackers to rewrite their entire playbook)
- [ ] Apply **The Cyber Kill Chain** (Recon -> Weaponization -> Delivery -> Exploitation -> Installation -> C2 -> Actions on Objectives) AND **The Diamond Model** (Adversary, Infrastructure, Capability, Victim) to break down real breach reports

**Done When:** Given a public threat report (e.g., DFIR Report or CISA Advisory), you can extract a full Diamond Model summary and separate low-value hashes/IPs from durable TTPs.

### Phase 2: Mastering MITRE ATT&CK & ATT&CK Navigator

Use ATT&CK as a practical gap-analysis map rather than just a buzzword wall poster.

- [ ] Understand ATT&CK structure: **Tactics** (the *why*, e.g., Persistence, Credential Access) -> **Techniques** (`T1053`) -> **Sub-Techniques** (`T1053.005` Scheduled Task) -> **Procedures** (exact commands a specific group used)
- [ ] Map **Data Sources & Data Components** (e.g., to detect `T1053.005`, you need `Process Creation` + `Scheduled Job Creation` / Event ID `4698` / Sysmon `1`)
- [ ] Use **MITRE ATT&CK Navigator** to build layered heatmaps:
  - Layer 1: Threat groups targeting your sector (e.g., FIN7, Scattered Spider, APT29)
  - Layer 2: Your organization's current SIEM/EDR detection coverage (Green = tested alert, Yellow = logged only, Red = blind spot)
  - Merge layers to pinpoint your **top high-risk blind spots**
- [ ] Learn **STIX 2.1 / TAXII 2.1** basics — the standard JSON/API format tools use to exchange structured threat objects (`Indicator`, `Threat-Actor`, `Malware`, `Attack-Pattern`, `Relationship`)

**Done When:** You have built an ATT&CK Navigator JSON layer comparing a chosen threat group's techniques against your lab logging coverage and identified 3 concrete visibility gaps.

### Phase 3: Threat Intel Platforms (MISP / OpenCTI) & Intel-to-Detection

Turn threat reports into working detections and test them cleanly.

- [ ] Explore **MISP** (Malware Information Sharing Platform) and **OpenCTI**:
  - Ingest community feeds (abuse.ch ThreatFox / URLhaus / MalwareBazaar, AlienVault OTX, CISA advisories)
  - Tag indicators using **TLP (Traffic Light Protocol)**: `TLP:CLEAR`, `TLP:GREEN`, `TLP:AMBER`, `TLP:RED` so sensitive intel is never leaked
  - Enforce **IOC Expiration / Decay** (an IP from 18 months ago is probably a legitimate cloud tenant today!)
- [ ] Convert tactical TTPs from threat reports into **Sigma rules** (behavior-based log rules) and **YARA rules** (file/memory signatures)
- [ ] Validate every new intel-driven rule with **Atomic Red Team** or safe lab simulation to confirm it actually fires on the expected telemetry and doesn't flood the SOC

**Done When:** You can take a real threat advisory, extract both a short-lived IOC list (with decay/TLP tags) and a durable **Sigma rule** targeting the underlying technique, and validate the Sigma rule syntax cleanly.

### Phase 4: Professional — Analytic Tradecraft and Stakeholder Intelligence

Good intelligence changes a decision. Everything else is reading material.

- [ ] Write **priority intelligence requirements** with real decision makers, and stop collecting data that answers none of them
- [ ] Use **structured analysis**, such as Analysis of Competing Hypotheses, and clear confidence words (low, moderate, high)
- [ ] Treat **attribution** carefully: separate infrastructure, tools, behavior, and motive, and consider false flags

**Portfolio Project:** Choose one sector and publish a threat profile: likely actors, top ten techniques, a coverage map, two tested detections, and a one-page brief for leaders.

**Done When:** Your one-page brief leads to a clear recommendation, and a reader can trace each claim to a source and a confidence level.

---

## How to Do It (Hands-On Practice)

### 1. Turning a Threat Advisory into a Sigma Rule (Top of the Pyramid!)

Suppose a CTI report warns that a ransomware affiliate runs `vssadmin.exe delete shadows /all /quiet` or `wbadmin delete catalog` (`T1490` — Inhibit System Recovery). Don't just block one file hash—write a behavioral **Sigma** rule:

```yaml
title: Volume Shadow Copy Deletion via Vssadmin or Wmic
id: 6c8b2c14-1d4b-4b88-9b70-example00001
status: experimental
description: Detects attempts to delete Volume Shadow Copies, a common precursor to ransomware encryption (MITRE T1490).
references:
  - https://attack.mitre.org/techniques/T1490/
author: Defender Roadmap Lab
date: 2026-01-15
tags:
  - attack.impact
  - attack.t1490
logsource:
  category: process_creation
  product: windows
detection:
  selection_vssadmin:
    Image|endswith: '\vssadmin.exe'
    CommandLine|contains|all:
      - 'delete'
      - 'shadows'
  selection_wmic:
    Image|endswith: '\wmic.exe'
    CommandLine|contains|all:
      - 'shadowcopy'
      - 'delete'
  condition: selection_vssadmin or selection_wmic
falsepositives:
  - Rare legitimate backup software maintenance scripts (filter by verified ParentImage/User)
level: high
```

Convert Sigma directly to Splunk/Elastic/Sentinel queries with `sigma-cli`:
```bash
# Install sigma-cli and convert a rule to Splunk SPL or Elastic Lucene
pip install sigma-cli
sigma plugin install splunk
sigma convert -t splunk -p sysmon rule_t1490.yml
```

### 2. Fetching Live Open Threat Feeds Safely (abuse.ch ThreatFox)

```bash
# Query recent IOCs from ThreatFox API (free community feed, check docs for API key policy)
curl -s -X POST https://threatfox-api.abuse.ch/api/v1/ -d '{ "query": "get_iocs", "days": 1 }' | head -n 40
```

### 3. Hands-On Labs (TryHackMe)

- [MITRE](https://tryhackme.com/room/mitre) — Navigate ATT&CK matrices, groups, software, and CAR/Shield mappings
- [BT: MISP](https://tryhackme.com/room/btmisp) — Hands-on MISP events, attributes, feeds, and IOC correlation
- [YARA](https://tryhackme.com/room/yara) — Write and test YARA rules against suspicious files
- [Meltdown Explained](https://tryhackme.com/room/meltdownexplained) — Connecting vulnerability/threat intelligence to real technical mechanics

---

## How NOT to Do It (Mistakes & Traps)

- **Hoarding millions of stale IP/hash IOCs in your SIEM**: Auto-blocking or alerting on every 2-year-old IP from free feeds floods analysts with false positives when cloud/CDN IPs get reassigned to legitimate businesses. Always apply **TTL / confidence scoring**.
- **Trying to achieve "100% green" across the entire MITRE ATT&CK matrix**: Nobody needs alerts for every macOS/ICS/mainframe technique if they run a standard Windows + AWS shop. Prioritize based on **your actual tech stack and realistic threat actors**.
- **Ignoring TLP (Traffic Light Protocol) sharing rules**: Sharing a `TLP:AMBER` or `TLP:RED` partner incident indicator into a public sandbox or unvetted Slack channel burns trust and can violate legal agreements.
- **Stopping at "the report gave us 12 hashes"**: By the time a blog post is published, attackers have already recompiled their binary with a brand-new hash. Always ask: *"What behavior (`Txxxx`) did this malware perform that survives a recompile?"*
- **Creating detection rules without checking whether you even collect the log source**: Mapping `T1003.001` looks great on paper, but it does zero good if Sysmon Event ID `10` or Credential Guard isn't deployed on endpoints.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **MITRE ATT&CK & Navigator** | Technique knowledge base & interactive coverage heatmap tool | [attack.mitre.org](https://attack.mitre.org/) · [mitre-attack.github.io/attack-navigator](https://mitre-attack.github.io/attack-navigator/) |
| **MISP** | Open-source Threat Intelligence & IOC sharing platform | [misp-project.org](https://www.misp-project.org/) |
| **OpenCTI** | Modern STIX 2.1 knowledge-graph threat intelligence platform | [opencti.io](https://www.opencti.io/) |
| **The DFIR Report** | Real-world intrusion case studies mapped to MITRE ATT&CK & Sigma | [thedfirreport.com](https://thedfirreport.com/) |
| **abuse.ch (ThreatFox / MalwareBazaar / URLhaus)** | High-signal free community IOC & malware sample feeds | [abuse.ch](https://abuse.ch/) |
| **SigmaHQ** | Community repository of 3,000+ open-source Sigma detection rules | [github.com/SigmaHQ/sigma](https://github.com/SigmaHQ/sigma) |
| **Atomic Red Team** | Small, scripted ATT&CK tests to validate your detections | [github.com/redcanaryco/atomic-red-team](https://github.com/redcanaryco/atomic-red-team) |

---

## How to Proceed Next

- Turn ATT&CK hypotheses into production hunts and rules in [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md)
- Pair external threat attribution and infrastructure pivoting with [OSINT Roadmap](../OSINT%20Roadmap/README.md)
- Analyze recovered malware samples behind CTI reports in [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md)
