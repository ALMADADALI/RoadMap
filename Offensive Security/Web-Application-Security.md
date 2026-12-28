# Web Application Security Roadmap

End-to-end web vulnerability discovery and exploitation covering HTTP anatomy, Burp Suite workflows, OWASP Top 10, authentication and session flaws, injection classes, client-side attacks, and server-side exploitation.

---

## The big picture

Every modern website is a conversation between your browser (the client) and someone else's computer (the server). Your browser sends an HTTP request—like "show me invoice #104"—and the server sends back an HTTP response with data, cookies, or an error.

Web security testing means sitting in the middle of that conversation with an intercepting proxy (like Burp Suite), reading what the application actually trusts, and asking smart "what if?" questions:
- What if I change `invoice=104` to `invoice=105`? (**Broken Access Control / IDOR**)
- What if I put database commands or HTML `<script>` tags inside a search box? (**SQLi / XSS**)
- What if I ask the server to fetch a URL pointing to its own internal network? (**SSRF**)
- What if I tamper with my session token or race two coupon requests at the exact same millisecond? (**JWT / Race Conditions**)

You do not need to memorize thousands of payloads. You need to understand how the app processes your input, read every response carefully, and test one hypothesis at a time.

![SQL injection. A normal name stays inside its quotes. An attacker types a quote, which closes the text early, so the rest runs as SQL.](../images/sql-injection.svg)

### See it happen

We built a small, unsafe login page on our own computer. We typed `' OR 1=1 --` as the user name and a wrong password.

![Practice login page with a quote and OR 1=1 typed as the user name](../images/sql-injection-login.webp)

The app signed us in as `admin`. The box shows the exact query that the database ran.

![The app answers Signed in as admin and shows the changed SQL query](../images/sql-injection-result.webp)

The fix is to use **prepared statements**. They keep typed text separate from the SQL command. Only try this on apps you own or are allowed to test.

---

## Before you start

Web hacking makes far more sense once HTTP, basic scripting, and encoding are second nature:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — HTTP/1.1 vs. HTTP/2, status codes, headers, cookies, TLS, and DNS
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Reading JavaScript/HTML/PHP and writing small Python request scripts
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Base64 vs. hashing vs. HMAC/RSA signatures (essential for JWTs and session tokens)
- [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) — Discovering subdomains, virtual hosts, and hidden directories before testing

---

## The learning path

### Phase 1: HTTP Anatomy, Proxy Mastery, and OWASP Top 10

In Phase 1, you learn how to read raw HTTP traffic, route your browser through an intercepting proxy, and spot the most common access control and exposure bugs.

- [ ] Read and modify raw HTTP requests manually: methods (`GET`, `POST`, `PUT`, `DELETE`), headers (`Host`, `Origin`, `Referer`, `Cookie`, `Authorization`), URL encoding, and body formats (`form-urlencoded`, `multipart`, `JSON`, `XML`)
- [ ] Set up [Burp Suite](https://portswigger.net/burp) (or OWASP ZAP) with your browser proxy (`127.0.0.1:8080`) and install its CA certificate so HTTPS traffic is readable
- [ ] Master Burp's core loop: **Proxy** (HTTP History + Intercept), **Repeater** (tweaking and resending one request), **Decoder** (URL/Base64/Hex), and **Intruder** (targeted fuzzing)
- [ ] Hunt for **Broken Access Control (IDOR / Forced Browsing)**: swap user IDs, object IDs, or HTTP verbs, and test whether low-privilege accounts can call admin endpoints
- [ ] Find **Information Disclosure & Misconfigurations**: exposed `.git/`, `.env`, `.bak` files, verbose stack traces, default credentials, and hidden parameters

**Done When:** You can walk through an entire lab app like OWASP Juice Shop or DVWA with Burp Suite logging every page, replay requests in Repeater to confirm an IDOR and an exposed sensitive file, and explain why each bug happened in plain English.

### Phase 2: Injection, Auth/Session, and Client-Side Attacks

In Phase 2, you move from simple parameter tampering into database injection, browser-side script execution, and breaking authentication/session logic.

- [ ] Understand and exploit **SQL Injection (SQLi)**: in-band (`UNION`, error-based), Blind Boolean, Time-based, second-order SQLi, and **NoSQL injection** (`$ne`, `$regex`) manually before ever touching `sqlmap`
- [ ] Exploit **Cross-Site Scripting (XSS)**: Reflected, Stored, and DOM-based XSS across HTML bodies, attributes, and JavaScript strings, plus bypassing basic filters/CSPs to prove impact
- [ ] Audit **Authentication, Sessions & JWTs**: rate-limit bypasses, password reset poisoning, MFA logic flaws, session fixation, and JWT attacks (`alg: none`, RS256-to-HS256 key confusion, weak HMAC secrets, `kid`/`jku` header injection)
- [ ] Test **CSRF & CORS Misconfigurations**: missing anti-CSRF tokens, `SameSite` cookie gaps, reflected `Access-Control-Allow-Origin` with `Access-Control-Allow-Credentials: true`, and `null` origin trust
- [ ] Exploit **Local File Inclusion (LFI) & Command Injection**: `../` traversal, PHP wrappers (`php://filter`, `php://input`, `data://`), log poisoning, and OS command separators (`;`, `|`, `$()`)

**Done When:** You can manually extract database tables via `UNION` or Blind Boolean SQLi in Burp Repeater, trigger a confirmed XSS PoC in a browser, and crack or forge a misconfigured JWT without relying on automated scanners.

### Phase 3: Server-Side Exploitation, Deserialization, and APIs

In Phase 3, you target the complex backend architecture behind modern web apps: internal proxies, XML/template parsers, object serialization, and HTTP protocol quirks.

- [ ] Exploit **Server-Side Request Forgery (SSRF)**: reach internal loopback/RFC1918 services or cloud metadata endpoints (`169.254.169.254`) using IP encoding (`127.1`, hex/octal), `@` URL confusion, or open redirects
- [ ] Exploit **XML External Entity (XXE) Injection**: read local files (`file:///etc/passwd`), trigger blind OOB DNS/HTTP exfiltration via external DTDs, and test SVG/DOCX/SOAP upload parsers
- [ ] Bypass **File Upload Restrictions**: double extensions, `.phtml`/`.phar`/`.htaccess`/`web.config` uploads, magic-byte/MIME spoofing, SVG XSS, and filename path traversal
- [ ] Detect and escalate **Server-Side Template Injection (SSTI)**: fingerprint engines (Jinja2, Twig, Freemarker, ERB, Velocity) with polyglots (`${{<%[%'"}}%\`) and chain objects to RCE
- [ ] Understand **Insecure Deserialization**: PHP magic methods (`__wakeup`, `__destruct`, `phar://`), Java gadget chains (`ysoserial`), Python `pickle`, and .NET `ViewState`
- [ ] Test **HTTP Request Smuggling & Race Conditions**: `CL.TE`/`TE.CL`/H2 downgrade smuggling, web cache poisoning, and single-packet race conditions in Burp Repeater
- [ ] Audit **REST & GraphQL APIs**: BOLA/IDOR, mass assignment, GraphQL introspection abuse, and alias/batching bypasses (see [API and GraphQL Hacking](API-and-GraphQL-Hacking.md) for the deep dive)

**Done When:** You can complete Practitioner/Expert multi-stage chains (e.g., SSRF -> internal admin panel, or SSTI -> RCE) in PortSwigger Web Security Academy and explain how to fix each flaw at the code level.

### Phase 4: Full-Scope Assessments of Modern Apps

Senior testers cover a complex app fully, explain root causes, and help the team fix whole groups of bugs.

- [ ] Plan coverage with the **OWASP WSTG and ASVS**, and record what you tested, not only what you found
- [ ] Test **modern stacks**: OAuth and passkey flows, WebSockets, server-side rendering, edge functions, and AI features
- [ ] Follow each bug to its **root cause**, and recommend a framework-level fix that removes every similar bug

**Portfolio Project:** Run a full assessment of an open-source web app in Docker. Publish the threat model, coverage checklist, report, and a patch for at least one real or planted issue.

**Done When:** Your report shows clear coverage, each finding can be repeated from your steps, and your patch passes the app's own tests.

---

## Practice

A reliable manual testing workflow beats throwing noisy scanners at a wall:

1. **Map the whole app first ("Walking the App"):** Click every button, register two test accounts (low-priv user A and user B, plus admin if available in your lab), and browse normally with Burp Proxy recording everything.
2. **Test Authorization on every endpoint:** Replay User A's requests using User B's cookie/JWT (or no cookie at all). Check every `id`, `uuid`, `account`, and `role` parameter.
3. **Probe inputs with precision in Repeater:** Send single test characters (`'`, `"`, `<`, `>`, `{{7*7}}`, `../`, `;`) and **read the exact response** (status code, length, error message, reflection context) before escalating payloads.
4. **Use CLI fuzzers and `sqlmap` only after confirming a signal:** Save the exact raw Burp request to `request.txt` and target a single parameter.

### Practical Command Playbook

```bash
# 1. Targeted directory and API endpoint fuzzing (filter noise with -mc / -fs)
ffuf -u https://target.lab/api/FUZZ -w /usr/share/seclists/Discovery/Web-Content/api/objects.txt -mc 200,201,301,302,401,403
gobuster dir -u https://target.lab -w /usr/share/seclists/Discovery/Web-Content/common.txt -x php,txt,bak,zip

# 2. Baseline web server checks (for lab enumeration)
nikto -h https://target.lab
nuclei -u https://target.lab -severity low,medium,high,critical

# 3. Targeted SQLMap from a saved Burp request (use -p to pin the vulnerable parameter)
sqlmap -r request.txt -p id --batch --dbs --level=3 --risk=2
sqlmap -r request.txt -p id -D appdb --tables --dump

# 4. Crack a weak HS256 JWT secret captured in Burp
hashcat -a 0 -m 16500 jwt.txt /usr/share/wordlists/rockyou.txt
```

### Mapped TryHackMe & PortSwigger Labs

#### TryHackMe Core Web Rooms
- [Web Fundamentals](https://tryhackme.com/room/webfundamentals)
- [WebAppSec 101](https://tryhackme.com/room/webappsec101)
- [Walking an Application](https://tryhackme.com/room/walkinganapplication)
- [Vulnerabilities 101](https://tryhackme.com/room/vulnerabilities101)
- [OWASP Top 10](https://tryhackme.com/room/owasptop10)
- [OWASP Juice Shop](https://tryhackme.com/room/owaspjuiceshop)
- [DVWA](https://tryhackme.com/room/dvwa)
- [OWASP Mutillidae II](https://tryhackme.com/room/owaspmutillidae)
- [WebGoat](https://tryhackme.com/room/webgoat)
- [RP: Web Scanning](https://tryhackme.com/room/rpwebscanning)

#### TryHackMe Tooling & Specific Vulnerability Rooms
- [Burp Suite Basics](https://tryhackme.com/room/burpsuitebasics) & [Burp Suite Repeater](https://tryhackme.com/room/burpsuiterepeater)
- [Learn OWASP ZAP](https://tryhackme.com/room/learnowaspzap)
- [Command Injection / Injection](https://tryhackme.com/room/injection)
- [LFI Basics](https://tryhackme.com/room/lfibasics) & [Inclusion](https://tryhackme.com/room/inclusion)
- [SQLi Lab](https://tryhackme.com/room/sqlilab) & [SQL Injection](https://tryhackme.com/room/sqlinjectionlm) & [SQHell](https://tryhackme.com/room/sqhell)
- [Learn SSTI](https://tryhackme.com/room/learnssti)
- [Vulnversity](https://tryhackme.com/room/vulnversity), [Juicy Details](https://tryhackme.com/room/juicydetails), [VulnNet1](https://tryhackme.com/room/vulnnet1)
- [NahamStore](https://tryhackme.com/room/nahamstore), [Bypass Disable Functions](https://tryhackme.com/room/bypassdisablefunctions), [WordPress CVE-2021-29447](https://tryhackme.com/room/wordpresscve202129447)

#### Dedicated PortSwigger Track
- Continue straight into the [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md) for Apprentice -> Practitioner -> Expert mastery and BSCP prep.

---

## Mistakes to avoid

- **Only test apps you own or have explicit written scope for:** Testing live websites—even "just trying `' OR 1=1--` in a login box"—without authorization or outside an active bug bounty scope is illegal. Always practice on local Docker apps (Juice Shop, DVWA), TryHackMe, HackTheBox, or PortSwigger Academy.
- **Don't run `sqlmap` or `nuclei` blindly before reading one HTTP response:** Automated scanners miss business logic flaws, IDORs, and multi-step auth bugs—and they get your IP blocked fast on real targets. If you don't understand why a parameter might be vulnerable manually, don't point `sqlmap` at it.
- **Don't copy-paste XSS/SQLi payloads without checking where your input lands:** A payload built for an HTML body (`<script>alert(1)</script>`) won't fire inside a quoted JavaScript string or HTML attribute. View the raw response source in Burp first.
- **Don't run destructive payloads in shared or real authorized targets:** Avoid `DROP TABLE`, deleting other users' records, or spraying thousands of password-reset emails during tests. Prove impact cleanly with benign PoCs (`SELECT @@version`, `alert(document.domain)`, `whoami`).
- **Don't ignore HTTP history and JavaScript files:** Hidden API routes, client-side role checks, and hardcoded tokens often sit right inside `.js` bundles you already loaded in Burp.

---

## Free tools

- **Intercepting Proxies:** [PortSwigger Burp Suite Community](https://portswigger.net/burp), [OWASP ZAP](https://www.zaproxy.org/)
- **Scanners & Fuzzers:** [Nikto](https://cirt.net/Nikto2), [Nuclei](https://github.com/projectdiscovery/nuclei), [WhatWeb](https://github.com/urbanadventurer/WhatWeb), [Wfuzz](https://github.com/xmendez/wfuzz), [ffuf](https://github.com/ffuf/ffuf)
- **Injection & Auth Tools:** [sqlmap](https://sqlmap.org/), [NoSQLMap](https://github.com/codingo/NoSQLMap), [THC-Hydra](https://github.com/vanhauser-thc/thc-hydra), [BeEF](https://beefproject.com/), [Cookie Cadger](https://github.com/CookieCadger/CookieCadger)
- **API & Web Service Tools:** [Astra](https://github.com/flipkart-incubator/Astra), [Fuzzapi](https://github.com/Fuzzapi/fuzzapi), [WS-Attacker](https://github.com/RUB-NDS/WS-Attacker), [Weevely3](https://github.com/epinna/weevely3)
- **Interactive Practice:** [PortSwigger Web Security Academy](https://portswigger.net/web-security), [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

---

## What to learn next

- **Master Interactive Web Labs:** Follow the [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md) from Apprentice through Expert.
- **Specialize in Modern APIs & Bounties:** Read [API and GraphQL Hacking](API-and-GraphQL-Hacking.md), [Bug Bounty Methodology](Bug-Bounty-Methodology.md), and [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md).
- **Turn Web Shells into Root:** Continue into [Privilege Escalation](Privilege-Escalation.md) after landing code execution on a web server.
- **Cross-Links:** [Offensive Security Index](README.md) · [Android Hacking Guide](../Android%20Hacking/README.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
