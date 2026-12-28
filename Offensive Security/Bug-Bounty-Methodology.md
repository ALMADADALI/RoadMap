# Bug Bounty Methodology Roadmap

A practical, grounded guide to bug bounty hunting—how to pick realistic programs, read scope rules without getting banned, run focused manual reconnaissance, spot high-impact logic bugs instead of noisy scanner alerts, and write clean reports that actually get triaged and paid.

> **Strict Scope & Rules Warning:** Bug bounty programs are **not** blank checks. Testing an out-of-scope domain, running aggressive scanners against fragile infrastructure, exfiltrating user data, or failing to follow disclosure rules can result in platform bans or legal action. Always read every line of the program policy before sending a single packet.

---

## Overview (In Plain English)

Beginners often picture bug bounty hunting as running three automated recon tools overnight and waking up to critical vulnerabilities. In reality, thousands of people run those exact same tools on every public program every day—meaning automated scanner findings are almost always marked as **Duplicate** or **Informative**.

Real bug bounty methodology is closer to investigative journalism than carpet bombing. You pick a target small enough to understand deeply, map how its features actually work as a real user, find the corners that automated scanners cannot understand (permissions, multi-step workflows, race conditions, password resets, billing logic), and prove impact cleanly with zero harm.

---

## Before You Start (Prerequisites)

Do not jump straight into live programs before you can recognize vulnerabilities reliably in safe labs:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Core security concepts, authorization models, and responsible disclosure ethics
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — DNS, HTTP headers, cookies, redirects, and TLS basics
- [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) — Subdomain discovery, ASN mapping, and tech-stack fingerprinting
- [Web Application Security](Web-Application-Security.md) — OWASP Top 10, XSS, SQLi, SSRF, IDOR, and CSRF
- [API and GraphQL Hacking](API-and-GraphQL-Hacking.md) — Testing JSON APIs, BOLA, and JWT/OAuth flows (huge share of modern bounties)

---

## Step-by-Step Learning Path

Build discipline first, then depth. Most successful hunters stick to one program for weeks rather than jumping between 20 targets a day.

### Phase 1: Beginner — Program Selection, Scope Hygiene, and Manual Mapping

- [ ] Learn how bug bounty platforms work (**HackerOne**, **Bugcrowd**, **Intigriti**, **YesWeHack**, plus independent **VDP**s — Vulnerability Disclosure Programs).
- [ ] Practice reading a program policy line by line: wildcard scope (`*.example.com`), exact hosts, out-of-scope exclusions, prohibited tests (DoS, social engineering, automated scanners), and required HTTP headers (like `X-Bug-Bounty`).
- [ ] Start with **VDPs or newly launched / wide-scope programs** (smaller competition while you learn reporting and triage workflows).
- [ ] Walk the target application like a real customer before testing a single payload—register two test accounts, enable every feature, upload files, invite teammates, and watch every request in Burp HTTP History.
- [ ] Build a clean **target notebook** (Markdown or Notion) listing roles, auth tokens, API endpoints, input fields, and weird behaviors to revisit.

> **Done When:** You can pick a practice target or VDP, write down its exact in-scope vs. out-of-scope assets, map all user roles and core workflows in Burp Suite, and identify 5 specific areas worth testing manually.

### Phase 2: Intermediate — Targeted Recon, High-Signal Bugs, and Avoiding Duplicates

- [ ] Use **targeted recon** to find forgotten assets rather than spamming massive wordlists: check Certificate Transparency (`crt.sh`), ASN/IP ranges, GitHub dorks for company repos, and JavaScript bundle parsing (`LinkFinder` / `xnLinkFinder`) for hidden API routes.
- [ ] Focus on **vulnerabilities scanners miss**:
  - Broken Access Control (**IDOR / BOLA**, multi-tenant data leaks, role-escalation flags)
  - Business logic flaws (coupon stacking, negative quantities, skipping payment/KYC/2FA steps)
  - **OAuth / Password Reset / Email Verification** flaws (`Host` header injection, weak reset tokens, account takeover via unverified email change)
  - **Stored XSS / Blind XSS** in admin support portals, feedback forms, and profile fields
  - **Race Conditions** on invites, gift cards, and wallet transfers
- [ ] Learn to distinguish **low-hanging / out-of-scope noise** (missing security headers, self-XSS, clickjacking on non-sensitive pages, generic `OPTIONS` method enabled) from real security impact.
- [ ] Test every finding twice with minimal impact before writing a report—never rely on a fluke or an error message alone.

> **Done When:** You consistently ignore informational scanner noise and can write a clean, step-by-step reproduction for an access-control, logic, or auth-flow bug in a realistic multi-user lab (like NahamStore or Juice Shop).

### Phase 3: Advanced — Deep Target Specialization, Chaining, and Clean Triage

- [ ] Pick **one complex target** (a SaaS platform, e-commerce app, or mobile + API ecosystem) and study its architecture over several weeks: frontend JS bundles, mobile APK/IPA API calls, webhooks, and third-party integrations.
- [ ] Practice **vulnerability chaining** to raise severity from Low/Medium to High/Critical (e.g., Open Redirect + OAuth `redirect_uri` bypass -> Account Takeover; Self-XSS + CSRF/Login-CSRF -> Stored XSS on victim; Info Disclosure -> Admin API access).
- [ ] Write automated **Nuclei custom templates** only for *new* target-specific patterns or newly disclosed CVEs rather than blasting public template packs.
- [ ] Master **triage communication**: respond calmly to "Needs More Info" or "Informative" replies with clear evidence, never argue emotionally, and accept valid duplicate verdicts gracefully.

> **Done When:** You have a repeatable personal checklist for a single target (Recon -> Role Matrix -> JS/API Audit -> Auth/Logic Testing -> Clean PoC Report) and can justify the CVSS/impact of any finding without hype.

### Phase 4: Professional — Research-Led Hunting

Top hunters find new bug patterns first, then look for where else they apply.

- [ ] Do **patch and changelog research** on one technology, turn what you learn into a test, and apply it to programs that allow it
- [ ] Track your **time and results** by target and bug type, so you can drop weak targets early
- [ ] Write **public research** after a fix is live and the program agrees, because your reputation leads to private invites and job offers

**Portfolio Project:** Publish a technical article about one bug class: how it works, a local vulnerable demo, a detection method, a fix, and a checklist for other hunters.

> **Done When:** Another person can run your demo, understand the root cause, and use your checklist without asking you for help.

---

## How to Do It (Hands-On Practice)

### 1. Safe, Lightweight Recon Workflow

```bash
# Passive subdomain collection (adjust scope strictly to authorized target)
subfinder -d example.com -silent -o subs.txt

# Check which subdomains are actually alive and inspect titles/tech
httpx -l subs.txt -title -tech-detect -status-code -silent -o alive.txt

# Extract hidden endpoints from client-side JavaScript files
katana -u https://app.example.com -jc -d 2 -silent | grep -E "\.js$" | sort -u > js_files.txt
```

### 2. Clean Bug Bounty Report Structure (Copy-Paste Template)

```markdown
## Summary
A Broken Object Level Authorization (IDOR) vulnerability in `/api/v2/invoices/{id}` allows any authenticated user to read PDF invoices belonging to other organizations.

## Severity & Impact
High — Exposes customer billing addresses, invoice totals, and partial payment metadata across tenants.

## Steps to Reproduce
1. Create Account A (`userA@example.com`) and Account B (`userB@example.com`).
2. As Account B, create an invoice and note its numeric ID (`id=10482`).
3. As Account A, replay the following request in Burp Repeater:
   `GET /api/v2/invoices/10482 HTTP/1.1`
   `Authorization: Bearer <Account_A_Token>`
4. Observe HTTP `200 OK` returning Account B's invoice data.

## Proof of Concept (Redacted)
[Attach clean HTTP request/response snippet + screenshot with sensitive data masked]

## Recommended Fix
Verify on the server that `invoice.organization_id == current_user.organization_id` before returning or generating the invoice resource.
```

### 3. Realistic Practice Platforms & Labs

- **TryHackMe:** [NahamStore](https://tryhackme.com/room/nahamstore) (specifically built like a real multi-subdomain bug bounty scope), [OWASP Juice Shop](https://tryhackme.com/room/owaspjuiceshop)
- **PortSwigger Web Security Academy:** [Business Logic Vulnerabilities](https://portswigger.net/web-security/logic-flaws), [Race Conditions](https://portswigger.net/web-security/race-conditions), [Access Control](https://portswigger.net/web-security/access-control)
- **HackTheBox / Bug Bounty Tracks:** [HackTheBox Roadmap](HackTheBox-Roadmap.md) (CWES — Certified Web Exploitation Specialist path)
- **HackerOne Hacktivity:** Read 2–3 disclosed reports per week ([hackerone.com/hacktivity](https://hackerone.com/hacktivity)) to see how real hunters explain impact.

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Blasting live targets with default `nuclei`, `sqlmap`, or `ffuf` at 200 threads:** This triggers WAFs, degrades target uptime, violates "no automated scanning" rules in many policies, and rarely finds anything unique.
- **Submitting "Informative" or "Theoretical" reports:** Missing `Strict-Transport-Security`, `SPF` softfail without spoofable impact, `X-Frame-Options` on a static marketing page, or stack traces without exploitable secrets are almost always closed as N/A (which hurts your platform signal/reputation).
- **Testing with real people's accounts or PII:** Never brute-force real customer emails, modify someone else's profile, or download bulk customer databases to "prove" an IDOR. Use two accounts you own and stop as soon as impact is proven.
- **Ignoring Safe Harbor & NDA terms:** Never tweet, blog, or share screenshots of an unresolved bug—or a private program's name—without explicit written approval from the program.
- **Measuring progress only by payouts in Month 1:** Early duplicates mean you *are* finding real bugs—just slightly slower than someone else. Treat your first 5–10 duplicates as proof your eyes are calibrating.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Burp Suite + Param Miner + Autorize** | Manual testing, hidden parameter discovery, multi-role auth checks | [portswigger.net/burp](https://portswigger.net/burp) |
| **ProjectDiscovery (`subfinder`, `httpx`, `katana`)** | Fast passive recon and alive-host probing | [github.com/projectdiscovery](https://github.com/projectdiscovery) |
| **SecLists** | High-quality wordlists for endpoints, parameters, and payloads | [github.com/danielmiessler/SecLists](https://github.com/danielmiessler/SecLists) |
| **HackerOne Hacktivity / Hacker101** | Disclosed real-world bounty reports and free video training | [hacker101.com](https://www.hacker101.com/) |
| **Bugcrowd University** | Free structured lessons on common bounty bug classes | [bugcrowd.com/hackers/bugcrowd-university](https://www.bugcrowd.com/hackers/bugcrowd-university/) |

---

## How to Proceed Next

1. Sharpen your API testing edge with [API and GraphQL Hacking](API-and-GraphQL-Hacking.md) and [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md).
2. Level up your report quality and CVSS scoring using [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md).
3. Expand into mobile targets with [Mobile App Pentesting (iOS and Android)](Mobile-App-Pentesting-iOS-and-Android.md) or read open-source targets directly with [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md).
