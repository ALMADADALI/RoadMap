# Social Engineering and Phishing Simulation Roadmap

A disciplined, ethics-first roadmap for running **authorized** security awareness phishing simulations—covering OSINT-backed pretexts, email authentication checks (SPF, DKIM, DMARC), safe Gophish lab workflows, metric tracking, employee training follow-ups, and strict legal boundaries.

> **Legal & Authorization Red Line:** Social engineering and phishing simulations are **strictly illegal** without formal, signed authorization (Rules of Engagement / Statement of Work) from the target organization. Never spoof a company domain, register lookalike domains, harvest real employee passwords, or pretext individuals on your own. Everything in this guide applies strictly to isolated labs and contracted awareness engagements.

---

## Overview (In Plain English)

Even the best firewall cannot stop someone from handing over their own password if an email looks urgent, familiar, and believable. That is why organizations run **controlled phishing simulations**: safe, fake phishing exercises designed to measure how well employees spot lures, how fast the SOC sees suspicious emails, and whether email security controls catch spoofed senders.

Good simulation work is not about humiliating employees or collecting real passwords. It is about testing technical email defenses (**SPF**, **DKIM**, **DMARC**), designing realistic but safe training pretexts, measuring click/report rates over time, and turning every exercise into constructive education.

---

## Before You Start (Prerequisites)

Understand how email travels and how public information leaks before designing any authorized simulation:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Human-factor risk, CIA triad, and engagement ethics
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — DNS (`MX`, `TXT`, `CNAME`), SMTP (`25/587`), HTTP/TLS, and domain registration basics
- [OSINT Roadmap](../OSINT%20Roadmap/README.md) — Responsible passive information gathering from public sources
- [Email Security and Phishing Defense](../Defensive%20Security/Email-Security-and-Phishing-Defense.md) — How defenders configure SPF/DKIM/DMARC, inspect headers, and triage phishing

---

## Step-by-Step Learning Path

Learn the defensive email mechanics first, practice inside a local Docker/VM lab, and master governance and safety guardrails before ever touching a live client engagement.

### Phase 1: Beginner — Email Anatomy, SPF/DKIM/DMARC, and Authorization Rules

- [ ] Understand how SMTP works and why the `From:` header is trivially spoofable without authentication controls.
- [ ] Learn how **SPF** (authorized sending IPs), **DKIM** (cryptographic message signature), and **DMARC** (alignment + `none` / `quarantine` / `reject` policy) work together.
- [ ] Practice reading raw email headers (`Received`, `Authentication-Results`, `Return-Path`, `Reply-To`, `X-Originating-IP`) in a local lab.
- [ ] Study **engagement governance**: written authorization, approved target lists, explicit forbidden pretexts (never use fake medical emergencies, layoffs, bereavement, or real third-party brand impersonation without legal sign-off), and emergency kill-switch contacts.
- [ ] Understand why **real credential capture must be disabled or avoided** in awareness tests—track form submission events without storing plaintext passwords.

> **Done When:** You can audit any domain's DNS for SPF, DKIM, and DMARC records, explain why `p=none` or `+all` leaves a domain exposed, and write a clear pre-engagement safety checklist.

### Phase 2: Intermediate — OSINT Pretexts, Gophish Lab Setup, and Safe Lures

- [ ] Practice **passive organizational OSINT** (public job postings, naming conventions like `first.last@company.com`, public tech stack clues, seasonal business cycles) to understand how real attackers craft believable pretexts.
- [ ] Deploy **Gophish** inside an isolated local lab (`localhost` or private VM subnet with MailHog/Postfix) to learn sending profiles, email templates, landing pages, user groups, and tracking pixels.
- [ ] Configure tracking safely: learn how open tracking (1x1 image beacons, often blocked or pre-fetched by scanners) differs from link clicks and credential-page submits.
- [ ] Design **tiered pretext difficulty** for awareness campaigns:
  - Level 1 (Easy): Obvious mismatched sender domain, generic greeting, urgent tone
  - Level 2 (Medium): Internal-looking IT/HR workflow update using plausible formatting
  - Level 3 (Advanced): Context-aware vendor or collaboration lure aligned with public workflows
- [ ] Test your lab templates against a local mail sink first to inspect rendering, broken links, and header alignment before sending.

> **Done When:** You have a working local Gophish + local SMTP test lab where you can run a mock campaign against test inboxes, log opens/clicks without storing passwords, and export clean CSV metrics.

### Phase 3: Advanced — Metrics, SOC Coordination, and Defensive Improvement

- [ ] Distinguish **vanity metrics** ("click rate") from **meaningful resilience metrics**:
  - Click rate vs. Submit rate
  - **Report rate** (how many users used the "Report Phish" button!)
  - **Mean Time to Report (MTTR)** and whether the SOC actually saw and blocked the campaign
- [ ] Coordinate **allowlisting vs. realistic testing**: understand when a company tests *user awareness* (temporarily allowlisted) vs. *technical email gateway + SOC response* (un-allowlisted, realistic delivery test).
- [ ] Build constructive **just-in-time teachable moments**—landing pages that gently explain the 3 red flags the user missed without shaming them.
- [ ] Present executive and technical takeaways clearly: link simulation results directly to concrete fixes (enforcing DMARC `p=reject`, deploying FIDO2/hardware keys to make stolen passwords useless, and tuning external-email banners).

> **Done When:** You can run a full end-to-end lab simulation, analyze click vs. report rates, identify email authentication gaps, and produce a non-punitive remediation summary.

### Phase 4: Professional — Human Risk Programs and Deepfake Defense

AI makes fake voices and perfect writing cheap. Strong processes matter more than spotting spelling mistakes.

- [ ] Design a **yearly human-risk program** by role: finance, help desk, executives, and developers face different attacks
- [ ] Test **identity checks at the help desk** with written approval, because password-reset calls are a common way in
- [ ] Prepare for **voice and video impersonation** with callback rules and shared verification steps that do not depend on recognizing a voice

**Portfolio Project:** Create a program pack for a fictional company: approval form, three role-based scenarios, privacy rules, teaching pages, metrics, and a help desk verification process.

> **Done When:** A legal or HR reader would approve your pack, and your metrics reward reporting instead of punishing people who clicked.

---

## How to Do It (Hands-On Practice)

### 1. Auditing Email Authentication Records (Passive DNS Checks)

```bash
# Check MX records (who handles incoming mail for the domain)
dig +short MX example.com

# Check SPF record (look for risky '~all', '?all', or '+all' vs strict '-all')
dig +short TXT example.com | grep -i "v=spf1"

# Check DMARC policy (look for p=none vs p=quarantine or p=reject)
dig +short TXT _dmarc.example.com

# Check common DKIM selectors (selector names vary by provider: google, selector1, s1, default)
dig +short TXT google._domainkey.example.com
dig +short TXT selector1._domainkey.example.com
```

### 2. Safe Local Gophish + MailHog Lab (Docker — Zero External Emails Sent)

```bash
# Create an isolated Docker network so nothing leaves your machine
docker network create phish-lab

# Start MailHog (captures all test emails locally with a web UI at http://127.0.0.1:8025)
docker run -d --name mailhog --network phish-lab \
  -p 127.0.0.1:8025:8025 -p 127.0.0.1:1025:1025 mailhog/mailhog

# Start Gophish (admin UI at https://127.0.0.1:3333, phishing listener on 127.0.0.1:8080)
docker run -d --name gophish --network phish-lab \
  -p 127.0.0.1:3333:3333 -p 127.0.0.1:8080:80 gophish/gophish

# View Gophish initial admin password from container logs
docker logs gophish 2>&1 | grep -i "Please login with"
```

Inside Gophish (`https://127.0.0.1:3333`):
- Set **Sending Profile** SMTP Host to `mailhog:1025` (no external mail ever sent).
- Under **Landing Pages**, **UNCHECK** *"Capture Passwords"* so only the submit event is recorded, never actual secrets.
- Send test campaigns to `testuser@lab.local` and view the delivered lures in MailHog (`http://127.0.0.1:8025`).

### 3. Safe Practice Rooms

- **TryHackMe:** [Phishing Analysis Fundamentals](https://tryhackme.com/room/phishingemails1tryoe), [Phishing Analysis Tools](https://tryhackme.com/room/phishingemails2ryt), [Phishing Prevention](https://tryhackme.com/room/phishingemails3tkgi), [Phishing Hidden Risks](https://tryhackme.com/room/phishingemails4gkxh)
- **Google Jigsaw Phishing Quiz:** [phishingquiz.withgoogle.com](https://phishingquiz.withgoogle.com/) (great interactive benchmark for spotting red flags)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Running simulations without written authorization:** Even "testing your own employer's coworkers as a prank" without signed executive approval can get you fired or prosecuted.
- **Saving plaintext employee passwords during a simulation:** Storing real corporate passwords in a Gophish database creates a massive liability if that server is compromised. Always disable password capture or use synthetic dummy accounts.
- **Using cruel, traumatic, or illegal pretexts:** Fake HR terminations, medical diagnoses, family emergencies, or impersonating government/law-enforcement agencies destroy employee trust and cross ethical/legal lines.
- **Sending simulations without notifying the client's SOC / Incident Response contact:** If you don't coordinate an emergency contact ("white card" / deconfliction channel), the blue team may burn hours treating your test as a real breach—or miss a real attacker hiding behind your test window.
- **Punishing employees instead of fixing root causes:** If 30% of staff fell for a fake login page, the primary fix is phishing-resistant MFA (FIDO2/WebAuthn) and stronger DMARC/filtering, not public shaming.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Gophish** | Open-source phishing awareness simulation framework (lab & authorized tests) | [getgophish.com](https://getgophish.com/) |
| **MailHog** | Local SMTP catch-all server for safe offline email testing | [github.com/mailhog/MailHog](https://github.com/mailhog/MailHog) |
| **MXToolbox / dmarcian** | Inspecting public SPF, DKIM, and DMARC health | [mxtoolbox.com](https://mxtoolbox.com/) |
| **NIST Phish Scale** | Framework for rating how hard a phishing lure is to spot | [nist.gov](https://www.nist.gov/) |
| **Social-Engineer Framework** | Educational taxonomy of ethical pretexting and communication cues | [social-engineer.org](https://www.social-engineer.org/) |

---

## How to Proceed Next

1. Pair your offensive simulation skills with defender workflows in [Email Security and Phishing Defense](../Defensive%20Security/Email-Security-and-Phishing-Defense.md).
2. Learn how authorized red teams handle initial access, communication, and deconfliction in [Red Teaming and Evasion](Red-Teaming-and-Evasion.md).
3. Practice clear, non-blaming client communication in [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md).
