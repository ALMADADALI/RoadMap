# Email Security & Phishing Defense

## The big picture

Email is still the **#1 front door** for ransomware, credential theft, and financial fraud. Why? Because even the strongest firewall happily delivers an email right into an employee's inbox—and all it takes is one convincing fake invoice or urgent "CEO message" to bypass technical perimeter walls.

Think of email authentication (**SPF**, **DKIM**, and **DMARC**) like verifying a physical letter:
- **SPF** checks the return address on the envelope against a list of post offices allowed to send mail for that company.
- **DKIM** is a tamper-proof wax seal stamped onto the letter with cryptography so nobody can alter the text in transit.
- **DMARC** is the receiver's rulebook: *"If the envelope AND the wax seal don't match the name printed inside the letter, throw it in the trash and send me a report."*

This roadmap teaches you how to deploy email authentication without breaking legitimate mail, read raw email headers like a detective, isolate malicious links and attachments, triage Business Email Compromise (BEC), and build a user reporting workflow that turns employees into sensors rather than victims.

![How a mail server checks an email. SPF checks the sending server, DKIM checks the signature, and DMARC asks if one of them matches the From address.](../images/email-checks.svg)

---

## Before you start

Make sure you understand DNS records, basic HTTP/URL structures, and public-key cryptography:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — How DNS (`MX`, `TXT`, `CNAME`), SMTP (`25`/`587`), and HTTP URLs work
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Public/private key signing (used by DKIM) and hashing
- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Phishing, social engineering basics, and defense-in-depth

---

## The learning path

Work through these phases steadily. Email changes affect live business communication, so always monitor before enforcing.

### Phase 1: Email Authentication (SPF, DKIM, DMARC & BIMI)

Stop attackers from spoofing your company's exact domain name (`@yourcompany.com`) and gain visibility into everyone sending mail on your behalf.

- [ ] Understand how SMTP separates the **Envelope Sender (`MAIL FROM` / `Return-Path`)** from the **Display Header (`From:`)**—and why attackers abuse that gap
- [ ] Audit every legitimate sender using your domain (Microsoft 365/Google Workspace, marketing tools like Mailchimp/HubSpot, ticketing systems, HR/payroll)
- [ ] Deploy **SPF (`TXT` record)**: list authorized sending IPs/includes, stay strictly under the **10 DNS lookup limit**, and avoid `+all` or `?all`
- [ ] Deploy **DKIM (`TXT`/`CNAME` selector records)**: sign outbound mail with `2048-bit` RSA keys where supported and rotate selectors periodically
- [ ] Deploy **DMARC (`_dmarc.yourdomain.com`)** safely in three stages:
  1. `p=none` (monitor only — collect `rua=` aggregate XML reports to find missing legitimate senders)
  2. `p=quarantine` (send unauthenticated mail to spam/junk, optionally ramping `pct=10` -> `100`)
  3. `p=reject` (block spoofed mail outright once 100% of legitimate mail passes aligned SPF or DKIM)
- [ ] Learn **DMARC Alignment** (why SPF or DKIM passing isn't enough unless the domain matches the visible `From:` header domain)
- [ ] Explore **BIMI** (Brand Indicators for Message Identification) + VMC certificates once DMARC is at `p=quarantine` (`pct=100`) or `p=reject`

**Done When:** You can inspect any domain's `TXT`, `_dmarc`, and `._domainkey` DNS records, spot an SPF 10-lookup violation, and explain why `p=none` gives zero spoofing protection by itself.

### Phase 2: Email Header Forensics & Payload Analysis

Learn to dissect suspicious `.eml` / `.msg` files safely without detonating malware on your own machine.

- [ ] Read **Email Headers from bottom to top** (from earliest `Received:` hop to your mail server) to trace the true originating IP and spot forged headers
- [ ] Inspect the **`Authentication-Results`** header (`spf=pass/fail`, `dkim=pass/fail`, `dmarc=pass/fail`, `compauth`)
- [ ] Spot classic **Display Name Spoofing** (`"CEO Name <random@gmail.com>"`) and **Lookalike / Homograph Domains** (`rnicrosoft.com`, Punycode `xn--...`)
- [ ] Defang URLs and IPs (`hxxps[:]//evil[.]example`) before documenting or sharing, and unwrap redirectors / URL-shorteners / QR-code ("quishing") lures safely
- [ ] Inspect suspicious attachments statically (`.html` smuggling pages, `.lnk`, `.iso`, `.one`, Office macros, `.zip` inside `.zip`) using isolated tools (`olevba`, `CyberChef`, sandbox detonation like **Any.Run** / **VirusTotal** / **Hybrid Analysis** — never upload confidential company emails to public sandboxes!)

**Done When:** Given a raw `.eml` file, you can trace the real sending IP, prove whether SPF/DKIM/DMARC passed and aligned, extract hidden redirect URLs safely, and classify it as spam, credential phishing, malware delivery, or BEC.

### Phase 3: BEC Triage, Sandboxing & User Reporting Workflows

Handle the trickiest attacks—ones sent from *compromised legitimate accounts* where SPF/DKIM/DMARC all pass—and build an operational SOC phishing pipeline.

- [ ] Understand **Business Email Compromise (BEC)** patterns: vendor bank-detail change requests, payroll redirect, gift-card/wire urgency, and AiTM (Adversary-in-the-Middle) credential theft capturing MFA session cookies
- [ ] Investigate **compromised internal or vendor mailboxes**:
  - Check inbox rules (`New-InboxRule` / forwarding to external addresses, hiding replies in `RSS Feeds` or `Deleted Items`)
  - Check Entra ID / Google Workspace sign-in logs for impossible travel, proxy/VPN ASNs, and rogue OAuth apps
  - Purge malicious emails across all mailboxes (`Content Search` / `Search-Mailbox` / MDO Threat Explorer)
- [ ] Configure **Secure Email Gateway (SEG)** / cloud mail defenses: external sender banners, attachment sandboxing, time-of-click URL rewriting, and newly-registered-domain (NRD) blocks
- [ ] Design a **User Reporting Workflow**: a one-click "Report Phish" button feeding into a dedicated triage queue (`phish@`) with automated enrichment, fast feedback loops ("Thank you, this was a confirmed phish / safe email"), and blameless awareness training

**Done When:** You have a complete step-by-step playbook for triaging a reported phish AND checking a potentially hijacked mailbox for hidden forwarding rules and rogue sessions.

### Phase 4: Enterprise Email Defense at Scale

Large companies send mail from dozens of services. The hard part is closing the gaps without blocking real business mail.

- [ ] Lead a **DMARC rollout** from `p=none` to `p=reject`: list every sender, fix alignment, and use aggregate reports to decide when each step is safe
- [ ] Reduce **adversary-in-the-middle** risk with phishing-resistant sign-in (FIDO2 or passkeys), device-bound sessions, and fast token revocation
- [ ] Agree on a **payment-change process** with finance that needs a call to a known number, because technical controls cannot stop every BEC message

**Portfolio Project:** Use a domain you own to move from no records to enforced SPF, DKIM, and DMARC. Publish the records, sample reports (with private data removed), and the decision log.

**Done When:** Spoofed mail from your domain is rejected by two different mail providers, while every approved sender still passes DMARC.

---

## Practice

### 1. Inspect SPF, DKIM & DMARC from the Terminal

Use `dig` (Linux/macOS) or `Resolve-DnsName` (PowerShell) to audit any domain's email posture in seconds:

```bash
# Check SPF record
dig +short TXT example.com | grep -i "v=spf1"

# Check DMARC policy
dig +short TXT _dmarc.example.com

# Check DKIM public key (selector varies: google, selector1, selector2, s1, etc.)
dig +short TXT selector1._domainkey.example.com
```

```powershell
# PowerShell equivalent
Resolve-DnsName -Name example.com -Type TXT | Select-Object -ExpandProperty Strings
Resolve-DnsName -Name _dmarc.example.com -Type TXT | Select-Object -ExpandProperty Strings
```

### 2. Example Strong SPF + DMARC Records

```text
# SPF on root domain (strict -all once all senders are verified, stay <= 10 DNS lookups)
v=spf1 include:spf.protection.outlook.com include:_spf.google.com -all

# DMARC phased rollout on _dmarc.yourdomain.com
# Step 1 (Monitor):
v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.com; fo=1

# Step 3 (Enforce):
v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; rua=mailto:dmarc-reports@yourdomain.com; pct=100
```

### 3. Safe `.eml` Header & URL Triage Commands

```bash
# Extract Authentication-Results, From, Return-Path, Reply-To, and Received hops cleanly
grep -iE "^(From:|Reply-To:|Return-Path:|Subject:|Date:|Authentication-Results:|Received:)" suspicious.eml

# Extract URLs safely without clicking or resolving them (review output manually)
grep -Eo "https?://[a-zA-Z0-9./?=_%:-]+" suspicious.eml | sort -u | sed 's/http/hxxp/g'
```

### 4. Hands-On Labs & Simulators

- [OSINT / OhSINT](https://tryhackme.com/room/ohsint) — Practice pivoting from artifacts, domains, and metadata safely
- [DNS in Detail](https://tryhackme.com/room/dnsindetail) — Master the DNS record types (`TXT`, `MX`, `CNAME`) behind email authentication
- [Phishing Analysis Fundamentals (LetsDefend / CyberDefenders / Blue Team Labs Online)](https://blueteamlabs.online/) — Practice inspecting real sanitized `.eml` headers and BEC lures in a browser lab

---

## Mistakes to avoid

- **Setting `p=reject` on Day 1 without `p=none` monitoring**: You will silently drop invoices, password resets, HR emails, and customer receipts from third-party SaaS tools you forgot existed. Always monitor `rua=` reports first.
- **Clicking suspicious links or opening attachments on your host OS**: Even "just checking what the page looks like" tips off tracking pixels (confirming the email address is active) or triggers drive-by downloads. Use URL scanners, `curl -I` from an isolated disposable VM, or an isolated browser sandbox.
- **Uploading sensitive HR/finance `.eml` files to public VirusTotal/Any.Run**: Public sandboxes make uploaded samples downloadable by researchers and competitors—stripping or never uploading confidential attachments prevents self-inflicted data leaks.
- **Relying solely on DMARC to stop BEC**: Attackers compromise real vendor mailboxes or register lookalike domains (`cont0so.com`) where SPF, DKIM, and DMARC all say `PASS`. Content, domain age, reply-to mismatch, and MFA/out-of-band verification for payment changes are mandatory.
- **Punishing employees who click phishing tests**: Shame cultures make users hide mistakes instead of reporting them early. Reward fast reporting—catching one patient-zero click in 5 minutes saves millions.
- **Forgetting to check Inbox Rules after resetting a phished user's password**: Attackers routinely add hidden Exchange/Gmail forwarding or delete rules (`Move to RSS Subscriptions`) before getting kicked out. Always purge active sessions AND audit inbox rules.

---

## Free tools

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **MXToolbox** | Inspect SPF, DKIM, DMARC, MX, and email headers | [mxtoolbox.com](https://mxtoolbox.com/) |
| **Google Admin Toolbox Messageheader** | Visual parser for raw email `Received:` hops and delays | [toolbox.googleapps.com/apps/messageheader](https://toolbox.googleapps.com/apps/messageheader/) |
| **LearnDMARC** | Interactive visual simulator showing how SPF/DKIM/DMARC interact | [learndmarc.com](https://www.learndmarc.com/) |
| **dmarcian SPF Surveyor** | Visualize SPF includes and count the 10-DNS-lookup budget | [dmarcian.com/spf-survey](https://dmarcian.com/spf-survey/) |
| **PhishTool (Community)** | Dedicated `.eml` / `.msg` header, attachment, and IOC triage platform | [phishtool.com](https://www.phishtool.com/) |
| **urlscan.io** | Inspect webpage DOM, screenshots, and redirects without visiting directly | [urlscan.io](https://urlscan.io/) |
| **CyberChef** | Decode Base64, HTML entities, punycode, and obfuscated scripts locally in-browser | [gchq.github.io/CyberChef](https://gchq.github.io/CyberChef/) |

---

## What to learn next

- Connect email telemetry to endpoint and SIEM alerts in [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md)
- Investigate post-phish host execution (macros, `.lnk`, credential theft) in [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md) and [Digital Forensics: Memory & Disk](./Digital-Forensics-Memory-and-Disk.md)
- Strengthen account logins against stolen phished passwords with FIDO2 & Conditional Access in [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md)
