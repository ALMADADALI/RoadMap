# Password Cracking and Credential Attacks Roadmap

A practical guide to offline hash cracking and safe online credential testing—covering hash identification, Hashcat & John the Ripper modes, rule-based mangling and mask attacks, building custom target wordlists with CeWL, and running authorized password spraying without triggering mass account lockouts.

> **Authorization & Lockout Warning:** Never spray passwords against live accounts or crack leaked real-world databases you are not authorized to audit. During authorized pentests, **always check the Active Directory lockout threshold and observation window first**—one careless spray can lock out hundreds of employees and halt a business.

---

## Overview (In Plain English)

When you recover a password hash during a lab or authorized engagement—from a database dump, an `/etc/shadow` file, a Kerberoast ticket, or an NTDS export—you usually cannot log in with the hash directly (unless the protocol supports Pass-the-Hash). You need to **crack** it offline.

Offline cracking is a race against math. Trying random characters (`aaaa`, `aaab`) takes centuries for anything longer than 8 characters. Instead, skilled pentesters combine **real human password habits** (base words + capitalization + numbers/symbols like `Summer2025!`) with GPU acceleration (**Hashcat**), smart transformation rules (`best64.rule`, `OneRuleToRuleThemAll`), and custom wordlists scraped from the target's own public vocabulary.

---

## Before You Start (Prerequisites)

Understand how hashes, salts, and authentication protocols work before firing up Hashcat:

- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Hashing vs. encryption, salts, slow KDFs (`bcrypt`, `Argon2`, `PBKDF2`), and why weak hashes crack fast
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — `/etc/shadow` formats, SAM/NTLM hashes, and Windows account lockout policies
- [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) — Extracting Kerberoast (`13100`), AS-REP Roast (`18200`), and NTLM (`1000`) hashes in AD labs
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — HTTP auth, SSH, RDP, and SMB authentication flows

---

## Step-by-Step Learning Path

Start by recognizing hash formats and running clean local dictionary attacks, then master rules/masks, and finally learn safe online spraying mechanics.

### Phase 1: Beginner — Hash Identification, Wordlists, and Basic Cracking

- [ ] Learn to identify common hash formats by length, prefix, and structure:
  - Raw **MD5** (`32 hex`), **SHA-1** (`40 hex`), **SHA-256** (`64 hex`)
  - **Windows NTLM** (`32 hex`, Hashcat mode `-m 1000`) vs. **Net-NTLMv2** (`user::domain:challenge:...`, `-m 5600`)
  - **Linux `/etc/shadow`**: `$1$` (MD5crypt), `$6$` (SHA-512crypt, `-m 1800`), `$y$` (yescrypt)
  - **Web / App hashes**: `$2y$` / `$2b$` (**bcrypt**, `-m 3200`), **JWT HMAC** (`-m 16500`), **Zip / KeePass / SSH keys**
- [ ] Practice using **hashid** / **haiti** / `hashcat --example-hashes` to confirm exact Hashcat mode numbers (`-m`).
- [ ] Run straightforward **Dictionary Attacks (`-a 0`)** in **Hashcat** and **John the Ripper** using `rockyou.txt` on safe CTF hashes.
- [ ] Learn how to crack **non-text files** (password-protected ZIPs, SSH `id_rsa` keys, KeePass `.kdbx`) using `*2john` helpers (`zip2john`, `ssh2john`, `keepass2john`).

> **Done When:** You can identify 8 common hash formats accurately, convert an encrypted SSH key or ZIP into a crackable format with `*2john`, and crack sample hashes in both Hashcat and John the Ripper.

### Phase 2: Intermediate — Rules, Masks, Hybrid Attacks, and Custom Wordlists

- [ ] Master **Rule-Based Attacks (`-r`)** in Hashcat: apply mutations (append `!`, capitalize first letter, `l33t` substitutions, append current years) using `best64.rule`, `dive.rule`, or `OneRuleToRuleThemAll.rule`.
- [ ] Master **Mask Attacks (`-a 3`)** using Hashcat charsets (`?l` lowercase, `?u` uppercase, `?d` digit, `?s` symbol, `?a` all) for structured passwords like `?u?l?l?l?l?d?d?d?d?s` (e.g., `March2026!`).
- [ ] Use **Combinator (`-a 1`)** and **Hybrid (`-a 6` / `-a 7`)** attacks to combine a wordlist with digits/symbols (e.g., `seasons.txt` + `?d?d?d?d?s`).
- [ ] Build **Custom Target Wordlists** in labs with **CeWL** (scrape industry words, product names, city names from a target lab site) and filter/deduplicate with `username-anarchy` or `mentalist`.
- [ ] Learn **Kerberos & AD hash modes**: Kerberoasting (`-m 13100` / `-m 19600` / `-m 19700`) and AS-REP Roasting (`-m 18200`).

> **Done When:** You can generate a custom CeWL wordlist from a local lab site, combine it with Hashcat rules and a year-suffix mask, and crack realistic corporate-style passwords (`Company2026!`) that are completely absent from `rockyou.txt`.

### Phase 3: Advanced — Safe Credential Spraying, Lockout Policy Checks, and Defense

- [ ] Understand the difference between **Brute-Force** (many passwords -> 1 user = instant lockout) and **Password Spraying** (1 carefully chosen password -> many users, spaced safely outside the lockout reset window).
- [ ] **Mandatory Pre-Spray Check in AD Labs:** Always query the domain password policy (`net accounts`, `nxc smb <DC> --pass-pol`) to verify:
  - Lockout Threshold (e.g., `5` bad attempts — or `0` meaning disabled, though still watch alerts!)
  - Lockout Observation Window & Reset Time (e.g., `30 minutes`)
- [ ] Understand **Kerberos vs. NTLM spraying risks**: repeated failed logins generate Windows Event ID `4625` / `4771` / `4740` (account locked out) and quickly alert any SOC.
- [ ] Understand **Credential Stuffing** risks and why defenders fight it using MFA/FIDO2, password-breach checks (`Have I Been Pwned` / Azure AD Banned Passwords), and rate limiting.
- [ ] Learn **cracking performance & potfiles**: managing `hashcat.potfile` (`--show`), `--username` parsing, and why salted slow KDFs (`Argon2id`, `bcrypt` cost 12+) defeat GPU cracking rigs.

> **Done When:** You can inspect an AD lab's password lockout policy before testing, perform a safe 1-password spray without locking a single test account, and write clear remediation guidance (14+ char passphrases, banned-password lists, Argon2id, FIDO2 MFA).

### Phase 4: Professional — Password Audits That Drive Change

A cracked hash is not the result. A company that stops using weak passwords is the result.

- [ ] Run a **password audit** with written approval, encrypted storage, limited access, and a deletion date for all hashes
- [ ] Analyze **patterns** (company name, seasons, reuse, shared admin passwords) and report totals, never a person's password
- [ ] Recommend **modern policy**: long passphrases, breached-password checks, no forced changes without a reason, and a move to passkeys

**Portfolio Project:** Generate a fake company password set, audit it, and publish a report with charts, pattern analysis, and a 90-day improvement plan. Use made-up data only.

> **Done When:** A manager can read your two-page summary, choose the first three actions, and find no real or personal password anywhere in it.

---

## How to Do It (Hands-On Practice)

### 1. Hash Identification & Cracking Examples

```bash
# Identify an unknown hash format locally
haiti '5f4dcc3b5aa765d61d8327deb882cf99'

# Dictionary + Rules attack on NTLM hashes (-m 1000)
hashcat -m 1000 -a 0 ntlm_hashes.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule

# Hybrid attack: dictionary word + 4 digits + 1 special char (e.g., Winter2026!)
hashcat -m 1000 -a 6 company_words.txt '?d?d?d?d?s'

# Show already cracked results from hashcat.potfile
hashcat -m 1000 ntlm_hashes.txt --show

# Crack an encrypted SSH private key with John the Ripper
ssh2john id_rsa > id_rsa.hash
john --wordlist=/usr/share/wordlists/rockyou.txt id_rsa.hash
```

### 2. Building Custom Wordlists & Checking Lockout Policies Safely

```bash
# Scrape custom words (min length 6) from a lab web app
cewl -d 2 -m 6 http://target.local/ -w custom_words.txt

# ALWAYS check domain password policy BEFORE any authorized AD spray
nxc smb 10.10.10.10 -u testuser -p 'LabPass123!' --pass-pol

# Safe single-password spray check in a lab (after confirming lockout threshold >= 5)
nxc smb 10.10.10.10 -u users.txt -p 'Spring2026!' --continue-on-success
```

### 3. Recommended Free Labs & Rooms

- **TryHackMe:**
  - [Crack the Hash](https://tryhackme.com/room/crackthehash) & [Crack the Hash Level 2](https://tryhackme.com/room/crackthehashlevel2)
  - [Hydra](https://tryhackme.com/room/hydra) — Online login testing basics in safe targets
  - [Password Security / John the Ripper](https://tryhackme.com/room/johntheripper0)
  - [Attacktive Directory](https://tryhackme.com/room/attacktivedirectory) — AS-REP & Kerberoast cracking
- **Local Practice:** Generate test hashes locally with `openssl passwd -6` or Python `hashlib` and benchmark your own rules against realistic passphrases.

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Spraying passwords without checking the lockout policy first:** Sending 5 guesses in 10 seconds against an account with a 3-attempt lockout policy causes immediate denial-of-service for real users. Always verify threshold + reset window first, and stop well below the threshold (e.g., max 1–2 attempts per reset window).
- **Uploading client hashes (especially NTLM, Kerberos, or `/etc/shadow`) to online hash-cracking sites:** Never upload client or corporate password hashes to public websites—that leaks sensitive credentials to unknown third parties. Crack offline on your own isolated machine.
- **Forgetting `--force` / CPU bottlenecks or missing `-m` mode:** Guessing the wrong `-m` mode makes Hashcat run for hours against nothing. Always test your command first on a single dummy hash with a known password to verify your syntax works!
- **Testing brute-force against cloud SSO (Entra ID / Okta) without explicit cloud authorization:** Cloud identity providers have aggressive smart-lockout, IP reputation bans, and immediate SOC alerts.
- **Recommending "change passwords every 90 days with 8 characters and 1 symbol" in reports:** Modern NIST SP 800-63B guidance explicitly discourages arbitrary forced rotation because users just increment `Spring2026!` -> `Summer2026!`. Recommend long passphrases, breached-password blocking, and phishing-resistant MFA instead.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Hashcat** | Fastest GPU/CPU password recovery engine | [hashcat.net/hashcat](https://hashcat.net/hashcat/) |
| **John the Ripper (Jumbo)** | Versatile CPU cracker + `*2john` format extractors | [openwall.com/john](https://www.openwall.com/john/) |
| **haiti / hashid** | Fast offline hash type identification | [github.com/noraj/haiti](https://github.com/noraj/haiti) |
| **CeWL** | Custom wordlist generator from web content | [github.com/digininja/CeWL](https://github.com/digininja/CeWL) |
| **SecLists (`Passwords/`)** | Curated baseline password & default credential lists | [github.com/danielmiessler/SecLists](https://github.com/danielmiessler/SecLists) |
| **NIST SP 800-63B** | Authoritative modern password policy standards | [pages.nist.gov/800-63-4](https://pages.nist.gov/800-63-4/) |

---

## How to Proceed Next

1. Use your cracking skills inside enterprise labs in [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) and [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md).
2. Learn how defenders harden AD and detect spraying in [Identity and Access Management Defense](../Defensive%20Security/Identity-and-Access-Management-Defense.md) and [SOC Operations and SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md).
3. Turn discovered weak-credential issues into impactful executive findings in [Pentest Reporting and Client Communication](Pentest-Reporting-and-Client-Communication.md).
