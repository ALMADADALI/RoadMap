# Threat Hunting & Detection Engineering

Waiting passively for vendor alerts leaves huge blind spots against attackers who abuse built-in admin tools ("living off the land") or novel exploits. This playbook teaches you how to map adversary behavior with **MITRE ATT&CK**, engineer high-signal endpoint telemetry (**Sysmon** and **Osquery**), write portable detections as code (**Sigma** and **YARA**), run hypothesis-driven hunts, and validate coverage with purple teaming.

---

## Overview (In Plain English)

Think of out-of-the-box antivirus and SIEM alerts as basic smoke alarms: they catch obvious fires, but a quiet intruder who uses stolen credentials, PowerShell, and scheduled tasks looks almost identical to a normal IT admin—until someone goes looking for them.

**Threat Hunting** is proactive detective work: instead of waiting for an alarm, you start from a question (*"If an attacker got onto a laptop today, how would they dump passwords or stay persistent without triggering our current rules?"*) and search your logs for statistical outliers—things that happen on 1 machine out of 500.

**Detection Engineering** is turning every confirmed hunt, threat-intel report, and pentest finding into clean, tested, version-controlled rules (**Sigma**, **YARA**, **SPL/KQL**) so your SOC catches that exact behavior automatically next time—without flooding analysts with false positives.

---

## Before You Start (Prerequisites)

Build these fundamentals before writing Sigma rules or hunting across fleet telemetry:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Understand LSASS, WMI, Registry Run keys, DLL loading, and Linux `auditd` / `/proc`.
- [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) — Know how logs are ingested, normalized (CIM/ECS), and searched in Splunk, Elastic, or Wazuh.
- [Network Defense & PCAP Analysis](./Network-Defense-and-PCAP-Analysis.md) — Recognize Zeek network telemetry, DNS anomalies, and C2 beaconing patterns.
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Comfort with YAML, regex, SQL (for Osquery), and Python automation.

---

## Step-by-Step Learning Path

Progress from understanding *what* to detect (ATT&CK & Pyramid of Pain) and collecting clean telemetry, to running structured hunts and shipping tested Sigma/YARA rules, to operationalizing CTI and purple-team testing.

---

### Phase 1: MITRE ATT&CK Mapping & Telemetry Engineering

In plain English, you cannot detect what you never logged, and blocking single file hashes is a losing game. Phase 1 teaches you how to aim for attacker *behaviors* and configure Sysmon/Osquery so the right evidence actually exists.

#### The Pyramid of Pain & Detection Maturity
David Bianco's **Pyramid of Pain** ranks how annoying it is for an attacker when you detect/block different indicators:
1. **Hash Values** (Trivial — attacker changes 1 byte and your hash is useless)
2. **IP Addresses** (Easy — attacker spins up a new VPS in 30 seconds)
3. **Domain Names** (Simple — attacker switches to a backup domain)
4. **Network / Host Artifacts** (Annoying — User-Agents, mutexes, weird filenames)
5. **Tools** (Challenging — forcing them to ditch `Mimikatz` or `SharpHound`)
6. **TTPs / Behaviors (Tough)** — Detecting *credential dumping from LSASS* or *kerberoasting behavior* regardless of which tool they recompiled.

#### MITRE ATT&CK Navigation
- Map **Tactics** (the *why*: Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, C2, Exfiltration, Impact) to **Techniques** (`T1059.001` PowerShell, `T1003.001` LSASS Memory, `T1053.005` Scheduled Task).
- Audit your real data sources against ATT&CK Navigator: never color a box green just because "we own an EDR"—verify the exact telemetry field (`CommandLine`, `GrantedAccess`, `TargetImage`) actually reaches your SIEM.

#### Telemetry Engineering (`Sysmon` + `Osquery`)
- **Sysmon**: Deploy modular configurations (`SwiftOnSecurity` or `olafhartong/sysmon-modular`) tuned to log high-signal events—Process Create (`1`), Network (`3`), ImageLoad (`7` for unsigned/non-System32 DLLs), CreateRemoteThread (`8`), ProcessAccess targeting `lsass.exe` (`10`), FileCreate (`11`), WMI (`19–21`), DNS (`22`)—while excluding noisy benign OS chatter so you don't melt disk I/O or SIEM quotas.
- **Osquery**: Query live endpoints across Windows, Linux, and macOS using standard SQL (`listening_ports`, `processes`, `startup_items`, `chrome_extensions`, `yara`).

#### Phase 1 Checklist
- [ ] Explain why detecting `T1003.001` (process reading `lsass.exe` memory) beats blocking a `Mimikatz.exe` SHA-256 hash.
- [ ] Complete [MITRE](https://tryhackme.com/room/mitre) and map 5 techniques from a real incident report in ATT&CK Navigator.
- [ ] Inspect `SwiftOnSecurity` vs `sysmon-modular` XML configs and identify how `Exclude` vs `Include` rules filter noise.
- [ ] Write an Osquery SQL query that joins `listening_ports` with `processes` to spot binaries listening from `/tmp` or `C:\Users\`.

> **Done When:** You can pick any ATT&CK technique (like Scheduled Task persistence or LSASS dumping), name the exact Windows/Sysmon/Linux event IDs required to observe it, and query live endpoint state with Osquery.

---

### Phase 2: Hypothesis-Driven Hunting & Detection-as-Code (Sigma & YARA)

In plain English, good threat hunting is science, not random keyword searching: you state a guess, check the data for rare outliers, and turn every true catch into an automated rule stored in Git.

#### The 4-Step Structured Threat Hunting Loop
1. **Form a Hypothesis**: Grounded in threat intel, a new CVE, or an ATT&CK gap (e.g., *"An attacker could abuse `rundll32.exe` or `mshta.exe` to run remote payloads without dropping an `.exe`"*).
2. **Verify Data Exists**: Confirm your SIEM actually collects `ParentImage`, `Image`, `CommandLine`, and `DestinationIp` for the hosts in scope.
3. **Hunt via Stacking & Outliers**:
   - **Least-frequent occurrence ("stack counting")**: Sort parent-child process pairs from rarest to most common—legitimate admin tools run thousands of times; `winword.exe -> cmd.exe -> regsvr32.exe` happens once.
   - **Anomalies**: Unsigned binaries running from `C:\Users\Public\`, service accounts logging in interactively (`LogonType 2/10`), first-ever outbound connections to rare ASNs.
4. **Operationalize**: Turn confirmed detections into version-controlled **Sigma** or **YARA** rules—or file a hardening ticket so the underlying misconfiguration gets fixed permanently.

#### Detection-as-Code with Sigma & YARA
- **Sigma**: Write vendor-neutral YAML rules once and transpile them (`sigma-cli` / `pySigma`) into Splunk SPL, Elastic KQL, Microsoft Sentinel KQL, or QRadar AQL.
- **YARA**: Sweep memory and disk across thousands of endpoints using Velociraptor, Osquery (`yara` table), or Wazuh.
- **CI/CD Discipline**: Treat detections like production software—store rules in Git, require PR peer review, lint syntax, run unit tests against recorded attack logs (`EVTX-ATTACK-SAMPLES` / `Attack-Range`), and graduate rules from `experimental` -> `test` -> `stable` only after measuring false positives.

#### Phase 2 Checklist
- [ ] Run a stack-counting hunt (`stats count by ParentImage, Image | sort count`) on lab Windows logs to spot the rarest process trees.
- [ ] Write a clean Sigma YAML rule with `logsource`, `selection`, `filter_legit`, `condition`, `level`, and `tags` (`attack.t...`), and transpile it with `sigma-cli`.
- [ ] Complete [YARA](https://tryhackme.com/room/yara) and [BP: Splunk](https://tryhackme.com/room/bpsplunk).
- [ ] Complete [DLL Hijacking](https://tryhackme.com/room/dllhijacking), [Linux Function Hooking](https://tryhackme.com/room/linuxfunctionhooking), and [Linux Backdoors](https://tryhackme.com/room/linuxbackdoors) to see how host persistence actually looks in logs.

> **Done When:** You can start from a plain-English attacker TTP, design a hunting query, convert it into a valid Sigma rule with a false-positive filter, and verify it compiles cleanly to your target SIEM language.

---

### Phase 3: Cyber Threat Intelligence (CTI), Breach Monitoring & Purple Teaming

In plain English, detections rot over time unless you feed them fresh real-world attacker behavior and test whether your alarms still ring when an attack runs.

#### Operationalizing CTI
- **4 Levels of CTI**: **Strategic** (executive risk trends) -> **Operational** (active campaigns & actor TTPs) -> **Tactical** (ATT&CK procedures & Sigma/YARA logic) -> **Technical** (IPs/domains/hashes with strict expiration TTLs—because attacker IPs go stale fast).
- **STIX / TAXII & MISP**: Ingest structured feeds safely and enable **warning-list filtering** so a noisy feed never tricks your firewall into blocking `8.8.8.8`, Cloudflare, or Microsoft Update IPs.
- **Breach, Leak & Domain Monitoring**: Monitor exposed employee passwords, leaked API keys in public repos/pastes, and lookalike phishing domains (`dnstwist`, `PhishTank`, `Netcraft`). Pair with the [OSINT Roadmap](../OSINT%20Roadmap/README.md) for infrastructure pivoting.

#### Purple Teaming & Continuous Validation
- Run safe adversary simulations (**Atomic Red Team**, **MITRE Caldera**, tracked in **VECTR**) side-by-side with Red/Blue operators.
- Measure three truths for every test:
  1. Did the **telemetry** get logged?
  2. Did the **detection rule** fire an alert?
  3. Did the **analyst** triage and document it within SLA?
- Understand deep OS & hardware edge cases (like CPU speculative execution in [Meltdown Explained](https://tryhackme.com/room/meltdownexplained)) so you can separate real enterprise risk from media hype.

#### Phase 3 Checklist
- [ ] Complete [BT: MISP](https://tryhackme.com/room/btmisp) and explain why technical IOCs need an expiration date (TTL).
- [ ] Run `dnstwist` against a domain you own or an authorized lab domain to see how typosquatted lookalikes are spotted early.
- [ ] Complete [Carnage](https://tryhackme.com/room/c2carnage), [Dunkle Materie](https://tryhackme.com/room/dunklematerieptxc9), [Solar, exploiting log4j](https://tryhackme.com/room/solar), and [Meltdown Explained](https://tryhackme.com/room/meltdownexplained).
- [ ] Execute 2 safe Atomic Red Team tests in an isolated lab VM and verify your Sigma/SIEM rule fires on both.

> **Done When:** You can read a fresh threat report or CVE advisory, extract its behavioral TTPs (not just hashes), write a detection rule, and prove with a controlled lab test that the rule fires end-to-end.

### Phase 4: Professional — Detection Engineering as a Product

A mature team can prove what it detects today and knows when a rule stops working.

- [ ] Build a **detection pipeline**: a rule in Git, a schema check, a test against saved attack logs, a test against normal logs, then deployment
- [ ] Find rules that **fail silently** by checking that each data source still arrives and that a scheduled test still fires
- [ ] Score each detection for **robustness**: how cheaply could an attacker avoid it without giving up the goal?

**Portfolio Project:** Publish a detection-as-code repo with at least eight Sigma rules, sample logs, automated tests, and a short design note for each rule that covers known ways around it.

> **Done When:** If someone breaks a rule or a field name changes, your tests fail before the change reaches production.

---

## How to Do It (Hands-On Workflow & Practice)

### 1. Sigma Rule Example: Non-System Process Reading LSASS Memory (`T1003.001`)
```yaml
title: Suspicious LSASS Access by Non-System Process
id: 7a8b9c0d-1111-4222-9333-abcdef123456
status: experimental
description: Detects processes outside System32/Program Files opening handles to lsass.exe with memory-read access masks.
logsource:
    category: process_access
    product: windows
detection:
    selection:
        TargetImage|endswith: '\lsass.exe'
        GrantedAccess|contains:
            - '0x1010'
            - '0x1410'
            - '0x1438'
            - '0x1fffff'
    filter_legit:
        SourceImage|startswith:
            - 'C:\Windows\System32\'
            - 'C:\Program Files\'
            - 'C:\Program Files (x86)\'
    condition: selection and not filter_legit
falsepositives:
    - Legitimate AV/EDR or diagnostic tools installed in custom paths (scope by signer + path)
level: high
tags:
    - attack.credential_access
    - attack.t1003.001
```
Convert it to Splunk or Elastic in one command with `sigma-cli`:
```bash
sigma convert -t splunk -p sysmon lsass_access.yml
sigma convert -t elasticsearch -p ecs_windows lsass_access.yml
```

### 2. Osquery Live Hunting Queries
```sql
-- Find processes running from user-writable temp/public folders with active network sockets
SELECT p.pid, p.name, p.path, p.cmdline, s.remote_address, s.remote_port
FROM processes p
JOIN process_open_sockets s ON p.pid = s.pid
WHERE p.path LIKE '%\Temp\%'
   OR p.path LIKE '%\Public\%'
   OR p.path LIKE '/tmp/%'
   OR p.path LIKE '/dev/shm/%';

-- List all listening ports and the binary owning each port
SELECT lp.port, lp.protocol, lp.address, p.pid, p.name, p.path
FROM listening_ports lp
JOIN processes p ON lp.pid = p.pid
WHERE lp.port != 0;
```

### 3. Safe Hunting Walkthrough (Weekly "Rare Parent-Child" Hunt)
1. Pick one hypothesis: *"Attackers running scripts from Microsoft Office (`winword.exe`, `excel.exe`, `outlook.exe`, `powerpnt.exe`)."*
2. Run a 7-day stack count in your SIEM grouping `ParentImage`, `Image`, and `count()`.
3. Filter out known benign helpers (e.g., `splwow64.exe` for printing) cleanly by exact path.
4. Inspect every remaining hit (`cmd.exe`, `powershell.exe`, `wscript.exe`, `mshta.exe`, `curl.exe`)—if any exist, pivot immediately to `CommandLine` and `Sysmon 3/22`!

### TryHackMe Hands-On Practice
1. **Frameworks & Detection Languages**
   - [MITRE](https://tryhackme.com/room/mitre) — ATT&CK Navigator, TTP mapping, CAR/Shield concepts
   - [YARA](https://tryhackme.com/room/yara) — Writing and testing YARA detection rules
   - [BT: MISP](https://tryhackme.com/room/btmisp) — Threat intelligence sharing and IOC correlation
   - [BP: Splunk](https://tryhackme.com/room/bpsplunk) — Hunting adversary activity across logs
2. **Tradecraft & Hardware/Kernel Threat Awareness**
   - [Meltdown Explained](https://tryhackme.com/room/meltdownexplained) — Speculative execution & side-channel hardware vulnerability mechanics
   - [Carnage](https://tryhackme.com/room/c2carnage) · [Dunkle Materie](https://tryhackme.com/room/dunklematerieptxc9) — Extracting TTPs from real campaign artifacts
   - [Solar, exploiting log4j](https://tryhackme.com/room/solar) — Understanding CVE-2021-44228 behavior to build JNDI/LDAP egress detections
   - [DLL Hijacking](https://tryhackme.com/room/dllhijacking) · [Linux Function Hooking](https://tryhackme.com/room/linuxfunctionhooking) · [Linux Backdoors](https://tryhackme.com/room/linuxbackdoors)
3. **OSINT & Breach Intelligence**
   - [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Breach/leak hunting, IP/domain intel, and email reputation workflows

---

## How NOT to Do It (Common Analyst & Engineering Mistakes)

1. **Writing detections purely on file hashes or single IP addresses**:
   - *Why it fails*: Attackers recompile a binary or rotate a cloud IP in seconds, turning hours of rule work obsolete immediately.
   - *Do this instead*: Hunt and write rules around **behaviors** (parent-child chains, access masks, command flags, protocol anomalies) at the top of the Pyramid of Pain.
2. **Shipping untested rules straight to production SOC queues**:
   - *Why it fails*: One untested rule that fires 3,000 times overnight teaches analysts to ignore *all* your rules.
   - *Do this instead*: Always backtest against 7–30 days of historical logs in `experimental` / shadow mode first; verify daily alert volume before waking up Tier 1.
3. **Checking "ATT&CK Green" on paper without testing live telemetry**:
   - *Why it fails*: Assuming Sysmon or EDR logs something doesn't mean the field actually reaches your SIEM or that your rule handles `pwsh.exe` as well as `powershell.exe`.
   - *Do this instead*: Run Atomic Red Team / Caldera purple-team tests quarterly and confirm the alert actually fires end-to-end.
4. **Ingesting raw CTI feeds straight into automated firewall blocks without warning lists**:
   - *Why it fails*: Bad open-source feeds occasionally list Google DNS (`8.8.8.8`), Cloudflare, or Office 365 IPs—causing instant outages if auto-blocked.
   - *Do this instead*: Apply MISP warning lists, confidence thresholds, and short TTLs before automating blocks.
5. **Hunting without recording what you checked ("Nothing bad found")**:
   - *Why it fails*: Next month another hunter wastes 4 hours running the exact same dead-end query—or misses a telemetry gap you already noticed.
   - *Do this instead*: Log every hunt's hypothesis, query, date range, telemetry gaps found, and outcome in a shared hunt notebook.

---

## Free Tools & Resources

| Category | Tools & References |
| :--- | :--- |
| **Detection Languages** | Sigma (`sigma-cli` / `pySigma`), YARA (`yara-python`), KQL / SPL / EQL |
| **Endpoint Telemetry & Hunting** | Sysmon, Osquery, Velociraptor, [OSSEC](https://www.ossec.net), [Sysdig Falco](https://sysdig.com) |
| **Network & Web Shell Hunts** | [Zeek](https://www.zeek.org), [Suricata](https://suricata.io), [NeoPI](https://github.com/CiscoCXSecurity/NeoPI), [DefenderCheck](https://github.com/matterpreter/DefenderCheck) |
| **CTI & Brand / Leak Monitoring** | MISP, OpenCTI, [dnstwist](https://github.com/elceef/dnstwist), [PhishTank](https://phishtank.com), [Netcraft](https://toolbar.netcraft.com) |
| **Validation & Attack Simulation** | Atomic Red Team, MITRE Caldera, VECTR, `EVTX-ATTACK-SAMPLES` |

---

## How to Proceed Next

- Deepen Sysmon, EDR, and Windows Event Forwarding skills in [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md).
- Master intelligence lifecycles and ATT&CK mapping in [Threat Intelligence & MITRE ATT&CK](./Threat-Intelligence-and-MITRE-ATTACK.md).
- Pair hunting workflows with triage queues in [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) and harden cloud targets in [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md).
