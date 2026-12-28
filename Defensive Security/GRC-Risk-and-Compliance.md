# GRC, Risk & Compliance

Governance, Risk, and Compliance (GRC) connects technical security work to business survival, customer trust, and legal requirements. Done poorly, GRC is annoying spreadsheet theater. Done right, it stops wasted effort by setting clear baselines, tracking real risks honestly, automating audit evidence, and testing disaster recovery before a crisis hits.

---

## Overview (In Plain English)

Imagine an engineering team building a house with zero blueprints, no smoke detectors, and no insurance—every team picks different locks, nobody checks if backups actually restore, and when a major customer asks *"Prove your customer data is safe"*, everyone panics for three weeks.

**GRC** is the operating system that keeps security organized across the whole company:
- **Governance**: Who makes the rules, what standards teams must follow, and who signs off on exceptions.
- **Risk Management**: Measuring what can actually hurt the business most—so you fix the biggest leaks first instead of chasing low-risk paperwork.
- **Compliance**: Proving with real evidence (not promises) that you meet laws and industry promises like **SOC 2**, **ISO 27001**, **GDPR**, **HIPAA**, or **PCI-DSS**.

---

## Before You Start (Prerequisites)

Build a basic understanding of core security concepts and technical environments first:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Understand the CIA triad, AuthN/AuthZ, threat modeling, and risk equations.
- [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) — Know how technical controls (MFA, encryption, IAM, vulnerability scanning) satisfy policy mandates.
- [AppSec & DevSecOps](./AppSec-and-DevSecOps.md) — Understand how SDLC gates, code reviews, and change management map directly to compliance audits.

---

## Step-by-Step Learning Path

Move from understanding security policies and frameworks, to measuring and treating risk across vendors and regulations, to automating audit evidence and testing business continuity.

---

### Phase 1: Governance Foundations & Core Frameworks

In plain English, every framework sounds intimidating until you realize they all ask versions of the same core questions: *Do you know what assets you have? Who has access? Are they patched? Are logs kept? Do backups work?* Phase 1 gives you the vocabulary and mental map.

#### Policies, Standards, Procedures & Baselines (Know the Difference)
- **Policy**: Short, high-level management rule (*"All sensitive customer data must be protected in transit and at rest"*). Reviewed yearly; rarely mentions specific tool names.
- **Standard**: Mandatory technical requirement (*"AES-256 at rest, TLS 1.2+ in transit, phishing-resistant MFA on all admin accounts"*).
- **Procedure / Runbook**: Exact step-by-step recipe (*"How to rotate AWS KMS keys and verify services"*).
- **Baseline / Guideline**: Recommended starter config (e.g., CIS Level 1 server image).

#### Major Security Frameworks
- **NIST Cybersecurity Framework (CSF 2.0)**: Six plain-English pillars—**Govern, Identify, Protect, Detect, Respond, Recover**—with maturity Tiers 1–4. The best bridge for talking to executives and boards.
- **ISO/IEC 27001 & 27002**: The gold-standard international cert for running an **ISMS** (Information Security Management System) using Plan-Do-Check-Act (PDCA), a **Statement of Applicability (SoA)**, and Annex A controls.
- **NIST SP 800-53**: Massive, detailed control catalog used by governments and large enterprises (`AC` Access Control, `AU` Audit, `CM` Configuration Management, `IR` Incident Response, `RA` Risk Assessment, `SC` System & Communications Protection).
- **CIS Critical Security Controls (v8)**: 18 prioritized, no-nonsense technical safeguards ordered by impact (Asset Inventory -> Data Protection -> Access -> Continuous Vuln Mgmt -> Audit Logs -> Email/Browser -> IR).

#### Phase 1 Checklist
- [ ] Explain the difference between a Policy, a Standard, a Procedure, and a Guideline using one concrete example (like passwords or encryption).
- [ ] Map 5 technical security tools (SIEM, EDR, MFA, Trivy, Backups) onto the 6 functions of **NIST CSF 2.0**.
- [ ] Complete [ISO 27001](https://tryhackme.com/room/iso27001) and [Principles of Security](https://tryhackme.com/room/principlesofsecurity).
- [ ] Complete [Physical Security Intro](https://tryhackme.com/room/physicalsecurityintro) to connect facility controls to compliance baselines.

> **Done When:** You can explain what ISO 27001, NIST CSF 2.0, NIST 800-53, and CIS Controls v8 are used for, and write a clean 1-page Security Standard without mixing up policy rules and step-by-step procedures.

---

### Phase 2: Risk Assessment, Compliance Regimes & Vendor Risk

In plain English, you cannot eliminate every risk—nor should you spend $100,000 protecting a $500 asset. Phase 2 teaches you how to score risks honestly, handle third-party vendors, and navigate major regulations.

#### Practical Risk Management Lifecycle
1. **Asset & Data Classification**: Tag data clearly—*Public*, *Internal*, *Confidential*, *Restricted/Regulated* (PII, PHI, PCI cardholder data, production secrets).
2. **Threat & Vulnerability Identification**: Pull real inputs from vulnerability scans, CISA KEV, pentest reports, and threat models.
3. **Risk Analysis**:
   - *Qualitative*:Likelihood × Impact (High/Medium/Low matrix)—fast and intuitive.
   - *Quantitative (**FAIR**)*: Expresses risk in dollars (**ALE = SLE × ARO**, Annualized Loss Expectancy = Single Loss Expectancy × Annualized Rate of Occurrence) so CFOs understand why a control pays for itself.
4. **Four Risk Treatment Decisions**:
   - **Mitigate**: Deploy a technical or process control to shrink likelihood/impact.
   - **Transfer**: Buy cyber insurance or shift financial liability via contract (note: you can transfer *cost*, never *reputation or legal accountability*).
   - **Avoid**: Stop collecting risky data you don't need, or retire the legacy service.
   - **Accept**: Formal executive sign-off recorded in the **Risk Register** with an explicit **expiration/review date**—never indefinite!

#### Major Compliance & Assurance Standards
- **SOC 2 (Type I vs. Type II)**: Built around Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy). **Type I** proves controls are designed properly on one day; **Type II** proves you actually operated them consistently over 3–12 months.
- **GDPR**: Lawful basis, data minimization, **72-hour** breach notification to regulators, DPIAs, and user access/deletion rights.
- **HIPAA / HITECH**: Safeguards for electronic Protected Health Information (ePHI) + Business Associate Agreements (BAAs).
- **PCI-DSS (v4.0)**: Strict security for payment cards—and why **network segmentation** shrinks the Cardholder Data Environment (CDE) audit scope dramatically.
- **Third-Party / Vendor Risk Management (TPRM)**: Screen SaaS/cloud vendors before onboarding using **SIG / CAIQ** questionnaires, read their SOC 2 Type II report (especially the **exceptions/carve-outs** and bridge letter!), require DPAs, and monitor them for breaches.

#### Phase 2 Checklist
- [ ] Classify 5 sample company datasets (marketing blog, employee SSNs, source code, customer credit cards, internal wiki) and pick protections for each.
- [ ] Write 3 realistic entries in a sample Risk Register using Mitigate, Avoid, and Time-Bound Accept.
- [ ] Explain the difference between **SOC 2 Type I** and **SOC 2 Type II** in plain English.
- [ ] Complete [Password Security](https://tryhackme.com/room/passwordsecurity) and [Starting Out In Cyber Sec](https://tryhackme.com/room/startingoutincybersec).

> **Done When:** Given a new SaaS vendor request or an overdue security finding, you can review a vendor's risk profile, recommend one of the four risk treatments, and document a clean exception with compensating controls and an expiration date.

---

### Phase 3: Audit Readiness, Evidence Automation & BCP/DR

In plain English, audits hurt only when teams scramble once a year taking manual screenshots. Phase 3 turns evidence into automated pipelines and tests whether your company can survive a real ransomware outage.

#### Continuous Audit Readiness ("Evidence-as-Code")
- Stop taking 400 manual screenshots in December. Automate weekly exports via APIs:
  - List of all employees + MFA enforcement status
  - GitHub branch protection & peer-review settings across production repos
  - Vulnerability SLA compliance metrics & closed tickets
  - Backup completion & verified restore logs
- Track every policy exception with a Jira ticket link, compensating control, approver name, and hard expiry date.
- **Metrics Executives & Auditors Actually Trust**: `% critical assets with healthy EDR`, `% laptops with full-disk encryption`, `Mean Time to Patch CISA KEVs`, `% staff completing phishing training`, `Count of expired risk exceptions`.

#### Business Continuity & Disaster Recovery (BCP / DR)
- **BIA (Business Impact Analysis)**: Define two critical numbers for every core business workflow:
  - **RTO (Recovery Time Objective)**: How long can the system be down before serious business harm? (e.g., 4 hours).
  - **RPO (Recovery Point Objective)**: How much recent data can we afford to lose? (e.g., 15 minutes).
- **3-2-1-1-0 Backup Rule**: **3** copies of data, on **2** different media types, **1** copy offsite, **1** copy **immutable / air-gapped** (ransomware cannot delete or encrypt it), and **0** errors verified by test restores.
- **Tabletop & Failover Drills**: Rehearse ransomware attacks, cloud region outages, and locked-out admin accounts with Engineering, Legal, PR, and Execs—**an untested backup is just wishful thinking**.

#### Phase 3 Checklist
- [ ] Define **RTO** and **RPO** for an e-commerce checkout service vs. an internal HR portal.
- [ ] Explain every digit of the **3-2-1-1-0** backup rule and why the immutable copy defeats modern ransomware.
- [ ] Complete [OpenVAS](https://tryhackme.com/room/openvas) to see how vulnerability scan reports serve as audit evidence.
- [ ] Draft a 1-page tabletop exercise scenario (e.g., primary cloud region outage or SaaS vendor breach) with 5 inject questions for Engineering, Legal, and Leadership.

> **Done When:** You can design an automated evidence collection checklist for SOC 2/ISO 27001, define RTO/RPO targets with a 3-2-1-1-0 backup architecture, and run a realistic tabletop exercise.

### Phase 4: Professional — Risk in Money Terms and AI Governance

Leaders fund what they understand. This phase turns risk into money and covers the newest governance area: AI.

- [ ] Estimate risk as a **range of yearly loss** (how often it happens × how much it costs) using the FAIR approach, and state your assumptions
- [ ] Map one control to **many frameworks** (ISO 27001, SOC 2, PCI DSS, NIST CSF 2.0) so teams collect evidence once
- [ ] Learn **AI governance**: the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), ISO/IEC 42001, and the EU AI Act. A 2026 amendment moved its main high-risk rules to 2 December 2027, so always check the current legal text before you give dates to a client

**Portfolio Project:** Create a GRC pack for a fictional 200-person company: risk register with money ranges, AI use policy, AI system inventory, vendor review, and a one-page board summary.

> **Done When:** You can defend one risk estimate in front of a peer who plays the CFO, including your data source, your range, and what would change your mind.

---

## How to Do It (Hands-On Workflow & Practice)

### 1. Control-to-Evidence Mapping Table (SOC 2 / ISO 27001 Cheat Sheet)
| Control Area | What Policy Requires | Automated Evidence You Collect |
| :--- | :--- | :--- |
| **Access Control** | MFA on all prod/SSO accounts | Weekly IdP API export showing `mfa_enabled = true` for 100% active users |
| **Change Management** | All prod code peer-reviewed | GitHub/GitLab branch protection JSON + merged PR sample list with approver != author |
| **Vulnerability Mgmt** | Criticals patched within SLA | Vulnerability scanner export + Jira ticket timestamps proving `resolved_at - found_at <= SLA` |
| **Endpoint Security** | Disk encryption + EDR active | MDM (Intune/Jamf) + EDR fleet compliance CSV (`encrypted = true`, `last_seen < 7d`) |
| **Resilience (BCP/DR)** | Verified recoverable backups | Quarterly automated restore test log + screenshot/hash check of restored DB |

### 2. Clean Risk Exception Template (Copy-Paste)
```markdown
- **Exception ID**: RISK-2026-014
- **System / Owner**: Legacy Billing API (`team-payments`)
- **Gap**: Cannot disable TLS 1.1 before Q3 partner migration (violates Encryption Standard §3.2)
- **Risk Rating**: Medium (Compensated)
- **Compensating Controls**: Restricted to partner static IP allowlist + WAF virtual patch + daily alert on TLS < 1.2
- **Approved By**: VP Engineering + CISO
- **Expiration Date**: 2026-06-30 (Auto-reopens ticket 14 days prior)
```

### 3. Safe Practical Exercise (Home / Study Drill)
1. Pick a familiar app (a personal homelab or an open-source project).
2. Download the **CIS Controls v8** Implementation Group 1 (IG1) spreadsheet or **NIST CSF 2.0** profile.
3. Score each safeguard (`Not Implemented` / `Partial` / `Implemented`), write down *what technical artifact proves it*, and build a 90-day remediation roadmap ordered by Risk Impact.

### TryHackMe Hands-On Practice
1. **Governance, Standards & Security Principles**
   - [ISO 27001](https://tryhackme.com/room/iso27001) — ISMS structure, Annex A controls, risk treatment, and auditing
   - [Principles of Security](https://tryhackme.com/room/principlesofsecurity) — CIA triad, security models, and access principles
   - [Physical Security Intro](https://tryhackme.com/room/physicalsecurityintro) — Facility access controls and physical compliance safeguards
2. **Operational & Career Context**
   - [Starting Out In Cyber Sec](https://tryhackme.com/room/startingoutincybersec) — Security governance and blue/red career alignment
   - [Password Security](https://tryhackme.com/room/passwordsecurity) — Translating policy standards into technical credential controls
   - [OpenVAS](https://tryhackme.com/room/openvas) — Generating compliance-ready vulnerability scan evidence

---

## How NOT to Do It (Common Analyst & Engineering Mistakes)

1. **Treating compliance as "checkbox theater" (passing the audit while staying insecure)**:
   - *Why it fails*: Having a pretty SOC 2 badge while storing backups on the same AD-joined NAS or skipping MFA on legacy VPNs still ends in ransomware.
   - *Do this instead*: Anchor every control in real risk reduction—make sure what satisfies the auditor actually blocks real attacker paths.
2. **Copying giant 80-page policy templates that nobody reads or follows**:
   - *Why it fails*: If your written policy says *"all passwords rotate every 30 days and every laptop runs three agents"* when nobody actually does it, auditors fail you for violating your *own* policy!
   - *Do this instead*: Write short, clear policies that reflect reality (or fix reality before signing the policy).
3. **Granting permanent "Risk Acceptances" with no expiration date**:
   - *Why it fails*: Temporary workarounds become permanent technical debt that gets forgotten until a breach.
   - *Do this instead*: Every accepted risk MUST have an owner, compensating controls, and a hard 30/90/180-day expiration date.
4. **Assuming backups work without ever running a restore test**:
   - *Why it fails*: Teams discover during ransomware that backups were corrupted, missing a key database, or encrypted alongside production.
   - *Do this instead*: Enforce **3-2-1-1-0** immutable backups and test full restores on a strict schedule.
5. **Skimming a vendor's SOC 2 report just to check it exists**:
   - *Why it fails*: The cover letter looks fine even when Section 3 lists major audit exceptions or excludes the exact subservice hosting your data.
   - *Do this instead*: Always read the auditor opinion, scope/carve-outs, user entity controls (CUECs—things *you* must configure!), and any noted exceptions.

---

## Free Tools & Resources

| Domain | Tools & Standards |
| :--- | :--- |
| **GRC & Risk Platforms** | Vanta, Drata, Eramba (open-source GRC), ServiceNow GRC, OneTrust |
| **Security Reporting & Tracking** | [Dradis](https://dradisframework.com/ce/), [Faraday](https://github.com/infobyte/faraday), [MagicTree](https://www.gremwell.com/what_is_magictree) |
| **Vulnerability Scoring** | CVSS, CVE / NVD, CISA KEV, EPSS |
| **Device & Encryption Compliance** | [BitLocker](https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/bitlocker-drive-encryption?view=windows-11), [FileVault](https://support.apple.com), [VeraCrypt](https://www.veracrypt.fr), [IBM MaaS360](https://www.ibm.com), [VMware AirWatch](https://www.air-watch.com), [ManageEngine MDM](https://www.manageengine.com) |
| **Authoritative Standards** | ISO/IEC 27001:2022, NIST CSF 2.0, NIST SP 800-53 Rev. 5, CIS Controls v8, AICPA SOC 2 |

---

## How to Proceed Next

- Connect policy and compliance mandates directly to technical enforcement in [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md), [Vulnerability Management & Patching](./Vulnerability-Management-and-Patching.md), and [AppSec & DevSecOps](./AppSec-and-DevSecOps.md).
- Review [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) for GRC career tracks and certifications (ISO 27001 Lead Implementer/Auditor, CISM, CRISC, CISSP).
