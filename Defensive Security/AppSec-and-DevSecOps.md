# AppSec & DevSecOps

Fixing a security bug in design or inside a pull request costs a fraction of cleaning up a breached production database. This playbook covers **Secure SDLC**, **STRIDE threat modeling**, automated **SAST / DAST / SCA / secret-scanning** pipeline gates, **SBOM** and software supply-chain security, defensive HTTP security headers, and concrete code remediation patterns.

---

## Overview (In Plain English)

Most security teams used to show up **two days before launch**, run a slow scan, hand developers a 200-page PDF of bugs, and get hated by everyone. **AppSec & DevSecOps** fixes that by baking fast, helpful guardrails right into how software is designed, coded, built, and deployed.

Instead of blocking every commit over trivia, you put lightweight automated checks in the developer workflow: **secret scanners** catch leaked API keys before they hit Git history, **SAST** catches dangerous patterns in your own code, **SCA** flags vulnerable open-source libraries, **DAST** pokes the running staging site for missing headers or injection bugs, and **SBOMs** track every third-party ingredient in your release so you know in seconds when the next Log4j hits.

---

## Before You Start (Prerequisites)

Get comfortable with how web apps, code, and security fundamentals fit together first:

- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Read functions, variables, SQL queries, APIs, and Git workflows comfortably.
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — Understand HTTP methods, headers, cookies, CORS, and TLS.
- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Know AuthN vs. AuthZ, trust boundaries, and STRIDE basics.
- [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) — Pair app security with container and cloud IAM controls.

---

## Step-by-Step Learning Path

Move from securing software design on a whiteboard, to automating scanners inside CI/CD pipelines, to locking down software supply chains and fixing the highest-impact code bugs directly.

---

### Phase 1: Secure SDLC & Threat Modeling (STRIDE)

In plain English, the cheapest bug you will ever fix is the one you spot on a whiteboard before anyone writes a single line of code. Phase 1 teaches you where security fits in the software lifecycle and how to run practical 30-minute threat models.

#### Shifting Security Left Without Slowing Teams Down
1. **Design**: Architecture review + lightweight **STRIDE** threat modeling whenever adding new services, auth flows, payment endpoints, or third-party integrations.
2. **Code (IDE & Pre-Commit)**: Pre-commit secret hooks (`gitleaks`), IDE linters, and secure-by-default framework wrappers (ORMs, auto-escaping templates).
3. **Build / CI**: Fast SAST, SCA, IaC/container scans, and artifact signing.
4. **Staging / Deploy**: DAST smoke checks against ephemeral preview environments + verifying HTTP security headers.
5. **Production**: WAF rules, runtime telemetry, and a clear vulnerability disclosure policy (`/.well-known/security.txt`).

#### Threat Modeling with STRIDE
Draw the trust boundaries (Browser -> API Gateway -> Auth Service -> Database) and ask six questions at every boundary:
- **S**poofing -> Can someone pretend to be another user/service? (*Fix: strong OIDC/FIDO2, strict JWT `alg`/`iss`/`aud` verification*).
- **T**ampering -> Can someone alter data in transit or storage? (*Fix: TLS, HMACs, parameterized SQL, strict server-side schema validation*).
- **R**epudiation -> Could someone deny performing an action? (*Fix: immutable structured audit logs with user IDs & correlation IDs*).
- **I**nformation Disclosure -> Can someone read data they shouldn't? (*Fix: generic error messages, object-level authorization checks on every ID to kill IDOR/BOLA*).
- **D**enial of Service -> Can one user crash or starve the app? (*Fix: rate limits, pagination caps, upload size limits, regex timeouts*).
- **E**levation of Privilege -> Can a regular user hit admin routes? (*Fix: server-side default-deny RBAC/ABAC on every single endpoint*).

#### Phase 1 Checklist
- [ ] Sketch a 4-box data-flow diagram for a login + file-upload feature, mark two trust boundaries, and list one STRIDE threat per letter.
- [ ] Complete [OWASP Top 10](https://tryhackme.com/room/owasptop10), [Web Fundamentals](https://tryhackme.com/room/webfundamentals), and [WebAppSec 101](https://tryhackme.com/room/webappsec101).
- [ ] Complete [Walking An Application](https://tryhackme.com/room/walkinganapplication) and [Vulnerabilities 101](https://tryhackme.com/room/vulnerabilities101).

> **Done When:** Before a new API endpoint is built, you can run a 20-minute STRIDE review, pinpoint where AuthZ or input validation is needed, and list concrete acceptance criteria for developers.

---

### Phase 2: Automated Testing (SAST, DAST, SCA & Secret Scanning)

In plain English, humans miss repetitive mistakes when shipping fast. Phase 2 puts four different security robots into CI/CD—each watching a different blind spot—while keeping noise low enough that engineers don't bypass them.

#### Know What Each Scanner Actually Finds
- **Secret Scanning (`Gitleaks`, `TruffleHog`)**: Catches AWS keys, database passwords, and `.env` files *before* they land in Git history. Remember: `git revert` or deleting a file later **does not** remove a leaked secret from Git history or forks—**rotate the secret immediately**.
- **SAST (Static Application Security Testing)**: Reads your source code / AST without running the app (**Semgrep**, **CodeQL**, Checkmarx `CxSAST`, Veracode, Flawfinder/Splint for C/C++). Write custom Semgrep rules tailored to your exact framework so findings have near-zero false positives.
- **SCA (Software Composition Analysis)**: Scans `package.json`, `requirements.txt`, `pom.xml`, `go.mod` for vulnerable third-party libraries and risky licenses (**Snyk**, Dependabot, OWASP Dependency-Check, Trivy, Retire.js).
- **DAST (Dynamic Application Security Testing)**: Attacks a live running staging/preview app over HTTP to spot missing headers, reflected XSS, SQLi, and misconfigured CORS (**OWASP ZAP**, Nuclei, Burp Enterprise, Nikto, Wapiti).

#### Smart CI/CD Rollout Strategy
1. Start non-blocking (`warn` / PR comment) for 2 weeks so you can tune out noisy rules.
2. Only **block merges** on high-confidence, actionable bugs (leaked active secrets, high-confidence SQLi/RCE patterns, reachable Critical CVEs *that have a patch available*).
3. Give developers the **one-line fix**, not just a generic CVE link.

#### Phase 2 Checklist
- [ ] Explain the difference between SAST, DAST, SCA, and Secret Scanning—and give one blind spot for each.
- [ ] Run `gitleaks` or inspect exposed Git history lessons via [Git Happens](https://tryhackme.com/room/githappens) and [Git and Crumpets](https://tryhackme.com/room/gitandcrumpets).
- [ ] Run an automated baseline scan against a practice app in [Learn OWASP ZAP](https://tryhackme.com/room/learnowaspzap).
- [ ] Practice finding and understanding real web flaws in [OWASP Juice Shop](https://tryhackme.com/room/owaspjuiceshop), [DVWA](https://tryhackme.com/room/dvwa), [WebGoat](https://tryhackme.com/room/webgoat), and [OWASP Mutillidae II](https://tryhackme.com/room/owaspmutillidae).

> **Done When:** You can wire a basic GitHub Actions / CI pipeline with Gitleaks + Semgrep + Trivy + ZAP baseline, read the output, and explain which findings should block a merge vs. go to triage.

---

### Phase 3: Supply Chain (SBOM), Security Headers & Code Remediation

In plain English, modern apps are 80% third-party packages and 20% your own code. Phase 3 teaches you how to track what is inside your builds (**SBOMs**), lock down browser protections (**Security Headers**), and write the exact code fixes for the bugs attackers exploit most.

#### Software Supply Chain & SBOM
- **SBOM (Software Bill of Materials)**: Auto-generate a machine-readable ingredient list (`CycloneDX` or `SPDX` via **Syft** or **Trivy**) on every build so you can answer *"Which services run Log4j or this compromised npm package?"* in 10 seconds instead of 10 days.
- **Build Integrity**: Commit lockfiles (`package-lock.json`, `poetry.lock`), pin GitHub Actions to **full 40-char commit SHAs** (not mutable `@v4` tags), sign artifacts/containers (`Sigstore Cosign`), and work toward **SLSA** build provenance.

#### Defense-in-Depth HTTP Security Headers & Cookie Flags
Set these at your reverse proxy, API gateway, or framework middleware:
- `Content-Security-Policy`: Nonce/hash-based `script-src`, `object-src 'none'`, `frame-ancestors 'none'` (kills most XSS impact and clickjacking).
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` (forces HTTPS).
- `X-Content-Type-Options: nosniff` (stops MIME-sniffing).
- `Referrer-Policy: strict-origin-when-cross-origin`.
- Session Cookies: `HttpOnly; Secure; SameSite=Lax` (or `Strict` for sensitive apps).

#### High-Impact Code Remediation Patterns
- **SQL Injection (SQLi)**: Parameterized queries / prepared statements—never concatenate user input into SQL strings.
- **Cross-Site Scripting (XSS)**: Context-aware auto-escaping (React/Vue/Django templates); avoid `dangerouslySetInnerHTML`/`innerHTML`, or sanitize strictly with DOMPurify.
- **SSRF (Server-Side Request Forgery)**: Allowlist exact schemes/hosts, resolve DNS and block RFC 1918 private IPs + cloud metadata (`169.254.169.254`) *at connect time*, and disable automatic HTTP redirects.
- **IDOR / Broken Object Level Authorization (BOLA)**: Never trust `?invoice_id=1042` alone—always scope database queries by the authenticated owner (`WHERE id = ? AND owner_id = ?`).

#### Phase 3 Checklist
- [ ] Generate a CycloneDX SBOM for a sample app or container image using `syft` or `trivy`.
- [ ] Pin a GitHub Action step to a full commit SHA instead of a floating version tag.
- [ ] Complete [Injection](https://tryhackme.com/room/injection), [SQL Injection Lab / LM](https://tryhackme.com/room/sqlinjectionlm), [SSTI](https://tryhackme.com/room/learnssti), [Django](https://tryhackme.com/room/django), and [Flask](https://tryhackme.com/room/flask).
- [ ] Fix one vulnerable SQLi or IDOR code snippet by hand using parameterized queries and server-side ownership scoping.

> **Done When:** You can generate an SBOM, inspect a live app's response headers/cookies for gaps, and rewrite vulnerable SQLi, XSS, SSRF, and IDOR snippets into secure production code.

### Phase 4: Professional — Running an AppSec Program

One secure app is a project. Fifty secure apps need a program that developers actually want to use.

- [ ] Build a **paved road**: a starter template with safe defaults (auth, headers, logging, CI checks) so the secure way is also the fastest way
- [ ] Set **gate rules by risk**: block a merge only for new, high-confidence, exploitable findings, and send everything else to a backlog with an owner
- [ ] Measure the program with **escaped defects** (bugs found in production), time to fix, and percentage of repos on the paved road, not with the number of findings

**Portfolio Project:** Take a deliberately vulnerable app and publish a repo with its threat model, a CI pipeline (SAST, SCA, secrets, SBOM), five fixed bugs, and a regression test for each fix.

> **Done When:** A pull request that brings back any of the five bugs fails your pipeline, and the error message tells the developer how to fix it.

---

## How to Do It (Hands-On Workflow & Practice)

### 1. Local DevSecOps CLI Checks (Run Before Pushing Code)
```bash
# 1. Scan full Git commit history for leaked secrets
gitleaks detect --source . --verbose

# 2. Run Semgrep SAST with OWASP/security rulesets
semgrep scan --config auto --severity ERROR ./src

# 3. Generate a CycloneDX SBOM and scan dependencies for High/Critical CVEs
trivy fs --format cyclonedx --output sbom.json .
trivy fs --severity HIGH,CRITICAL .
```

### 2. Vulnerable vs. Fixed Code Side-by-Side (IDOR + SQLi)
**Vulnerable (SQLi + Missing Ownership Check):**
```python
# BAD: string formatting allows SQLi, and any logged-in user can read anyone's invoice
query = f"SELECT * FROM invoices WHERE id = {request.args['id']}"
row = db.execute(query).fetchone()
```

**Fixed (Parameterized Query + Server-Side Tenant/User Scope):**
```python
# GOOD: parameterized placeholder prevents SQLi, and user_id comes strictly from verified session
invoice_id = int(request.args["id"])
row = db.execute(
    "SELECT id, amount, status FROM invoices WHERE id = ? AND owner_id = ?",
    (invoice_id, current_user.id),
).fetchone()
```

### 3. Minimal GitHub Actions CI Security Gate Concept
```yaml
# Fast, low-noise PR gate order:
# 1. Gitleaks (secrets)         -> fail fast (<10s)
# 2. Semgrep (SAST high-conf)   -> fail on ERROR severity in changed files
# 3. Trivy (SCA / container)    -> fail on CRITICAL with fix available
# 4. ZAP Baseline (staging URL) -> report headers & passive alerts on preview deploy
```

### TryHackMe Hands-On Practice
1. **Web Security & OWASP Foundations**
   - [OWASP Top 10](https://tryhackme.com/room/owasptop10) — Core web vulnerability classes and defenses
   - [Web Fundamentals](https://tryhackme.com/room/webfundamentals) · [WebAppSec 101](https://tryhackme.com/room/webappsec101)
   - [Walking An Application](https://tryhackme.com/room/walkinganapplication) · [Vulnerabilities 101](https://tryhackme.com/room/vulnerabilities101)
2. **Vulnerable Apps & Remediation Labs**
   - [OWASP Juice Shop](https://tryhackme.com/room/owaspjuiceshop) · [DVWA](https://tryhackme.com/room/dvwa) · [WebGoat](https://tryhackme.com/room/webgoat) · [OWASP Mutillidae II](https://tryhackme.com/room/owaspmutillidae)
   - [Learn OWASP ZAP](https://tryhackme.com/room/learnowaspzap) — Automated & interactive DAST scanning
3. **Source Code, Secrets & Framework Risks**
   - [Git Happens](https://tryhackme.com/room/githappens) · [Git and Crumpets](https://tryhackme.com/room/gitandcrumpets) — Git history & exposed secret hygiene
   - [Injection](https://tryhackme.com/room/injection) · [SQL Injection Lab / LM](https://tryhackme.com/room/sqlinjectionlm) · [SSTI](https://tryhackme.com/room/learnssti)
   - [Django](https://tryhackme.com/room/django) · [Flask](https://tryhackme.com/room/flask) — Web framework architecture & common pitfalls

---

## How NOT to Do It (Common Analyst & Engineering Mistakes)

1. **Blocking every PR over Info/Low SAST findings on Day 1**:
   - *Why it fails*: Developers get blocked on 140 noisy warnings when trying to ship a hotfix—so leadership tells them to disable the security scanner entirely.
   - *Do this instead*: Start in comment-only mode, tune out false positives, and block builds **only** on high-confidence criticals and leaked secrets.
2. **Thinking `git rm .env && git commit` fixes a leaked API key**:
   - *Why it fails*: The secret still lives forever in earlier Git commits, CI caches, and anyone who pulled the branch.
   - *Do this instead*: **Revoke and rotate the credential immediately**, then scrub history only as cleanup.
3. **Treating `100% clean SAST` as proof an app has no bugs**:
   - *Why it fails*: SAST cannot reliably catch business-logic flaws, broken authorization (IDOR/BOLA), or runtime misconfigurations.
   - *Do this instead*: Combine SAST + SCA + DAST + manual threat modeling/code review on auth and payment flows.
4. **Using mutable `@v3` tags on third-party GitHub Actions**:
   - *Why it fails*: If an upstream maintainer's account gets hijacked, they can silently overwrite `@v3` to steal your CI/CD secrets on the next build.
   - *Do this instead*: Pin third-party actions to full commit SHAs (`uses: owner/action@<40-char-sha>`) and update them via Dependabot.
5. **Assuming a WAF replaces fixing vulnerable code**:
   - *Why it fails*: WAF regex rules can be bypassed via encoding, JSON/GraphQL quirks, or HTTP smuggling—a WAF buys time while you patch, not permanent immunity.
   - *Do this instead*: Fix the root vulnerability in code and keep the WAF as defense-in-depth.

---

## Free Tools & Resources

| Category | Tools & References |
| :--- | :--- |
| **SAST & Code Auditing** | Semgrep, CodeQL, [Veracode](https://www.veracode.com/), [CxSAST (Checkmarx)](https://www.checkmarx.com), [Flawfinder](https://dwheeler.com), [Splint](https://github.com/splintchecker/splint), [Kiuwan](https://www.kiuwan.com/) |
| **SCA & Supply Chain** | [Snyk](https://snyk.io), [Retire.js](https://retirejs.github.io), `Trivy`, `Syft`, `Gitleaks`, `Sigstore Cosign` |
| **DAST & Web Scanners** | [OWASP ZAP](https://www.owasp.org), [Burp Suite](https://www.portswigger.net), [Nikto](https://cirt.net/Nikto2), [Wapiti](http://wapiti.sourceforge.net), [Acunetix](https://www.acunetix.com/) |
| **WAF & Runtime Shielding** | ModSecurity + OWASP CRS, [Qualys WAF](https://www.qualys.com), [Barracuda WAF](https://www.barracuda.com) |
| **Reference Checklists** | [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) |

---

## How to Proceed Next

- Pair defensive coding with offensive verification in [Web Application Security](../Offensive%20Security/Web-Application-Security.md) and [PortSwigger Labs Roadmap](../Offensive%20Security/PortSwigger-Labs-Roadmap.md).
- Harden where your built apps actually run in [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) and [Kubernetes & Container Security](./Kubernetes-and-Container-Security.md).
- Connect secure SDLC evidence and exception tracking to audits in [GRC, Risk & Compliance](./GRC-Risk-and-Compliance.md).
