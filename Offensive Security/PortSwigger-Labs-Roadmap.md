# PortSwigger Web Security Academy Roadmap

Complete progression through the free [PortSwigger Web Security Academy](https://portswigger.net/web-security) from **Apprentice** to **Practitioner** to **Expert**, culminating in **Burp Suite Certified Practitioner (BSCP)** exam readiness.

---

## Overview (In Plain English)

If you want to get genuinely good at web application hacking or bug bounties, **PortSwigger Web Security Academy** is the single best free training ground on the internet. Every single web vulnerability class comes with clear written lessons and live interactive labs you attack directly through your browser and Burp Suite.

The Academy organizes labs into three tiers:
- **Apprentice:** Teaches the core concept cleanly ("Here is what SQL injection or XSS looks like when nothing is blocking you").
- **Practitioner:** Adds realistic obstacles—filters, custom encodings, blind responses, race windows, and OAuth/JWT quirks.
- **Expert:** Combines advanced protocol smuggling, cache poisoning, deserialization gadget chains, and multi-step filter bypasses.

Working through all three tiers builds the **muscle memory** to look at an HTTP request in Burp Repeater and immediately spot what could go wrong.

---

## Before You Start (Prerequisites)

Make sure you have basic HTTP and proxy fundamentals down so Burp Suite feels natural:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — HTTP/1.1 vs. HTTP/2, headers, cookies, redirects, and TLS
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Reading JavaScript, HTML DOM sinks, and writing small helper scripts
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Base64, HMAC, RSA keys, and signatures (for JWT and OAuth modules)
- [Web Application Security](Web-Application-Security.md) — Core OWASP Top 10 concepts and TryHackMe web primer rooms

---

## Step-by-Step Learning Path

### Phase 1: Beginner — Apprentice Labs and Burp Suite Fundamentals

In Phase 1, you build fluent Burp Suite habits and solve every **Apprentice** lab so basic web bugs become instant reflexes.

- [ ] Configure your browser (or Burp's built-in Chromium browser) to proxy through `127.0.0.1:8080` with the PortSwigger CA certificate trusted
- [ ] Master **Burp Suite's core tools**: **Proxy** (HTTP History + Intercept), **Repeater** (fast manual payload testing), **Decoder** (URL/Base64/Hex/HTML), and **Intruder** / **Turbo Intruder**
- [ ] Complete **Apprentice SQL Injection**: `WHERE` clause bypass (`' OR 1=1--`), login bypass, basic `UNION SELECT` column-count & data-type probing
- [ ] Complete **Apprentice Cross-Site Scripting (XSS)**: Reflected XSS in HTML, Stored XSS in comments, basic DOM XSS (`document.write`, `innerHTML`, `location.search`)
- [ ] Complete **Apprentice Auth & Access Control**: username enumeration via response/timing differences, brute-force rate-limit bypasses, unprotected admin panels, IDOR (`?id=` tampering), and role parameter manipulation
- [ ] Complete **Apprentice Path Traversal & Command Injection**: `../../../etc/passwd` reads and `; whoami` / `| id` OS command injection
- [ ] Complete **Apprentice CSRF & Clickjacking**: auto-submitting HTML POST forms and `<iframe>` opacity overlays without `X-Frame-Options` / `frame-ancestors`
- [ ] Complete **Apprentice Info Disclosure, Business Logic, File Upload & SSRF**: stack traces, exposed `.git`/debug routes, negative quantity/price tampering, workflow skipping, simple PHP web shell upload, and `http://localhost/admin` SSRF

**Done When:** You have solved all Apprentice-level labs across the core OWASP topics without peeking at the solution box before trying at least three distinct payloads in Burp Repeater.

### Phase 2: Intermediate — Practitioner Labs and Chained Exploitation

In Phase 2, you move from simple proof-of-concept inputs into blind extraction, filter bypasses, modern auth protocols, and race conditions.

#### Injection & Server-Side Modules
- [ ] Complete **SQL Injection (Practitioner)**: Oracle/MySQL/PostgreSQL/MSSQL fingerprinting, Blind Boolean conditional responses/errors, Time-based (`pg_sleep`, `WAITFOR DELAY`), OOB DNS/HTTP via Collaborator, and XML encoding filter bypasses
- [ ] Complete **NoSQL Injection**: operator injection (`$ne`, `$gt`, `$where`, `$regex`) for login bypass and blind character-by-character extraction
- [ ] Complete **OS Command Injection & XXE**: blind command injection via output redirection or Collaborator OOB; XXE file read, blind XXE via external DTDs, `XInclude`, and SVG upload XXE
- [ ] Complete **SSRF (Practitioner)**: bypass IP/domain blacklists and whitelists (`127.1`, octal/hex IP, `@` URL confusion, open redirects) to reach internal admin endpoints
- [ ] Complete **Server-Side Template Injection (SSTI)**: fingerprint ERB, Tornado, Jinja2, Freemarker, Handlebars, and Velocity and escalate to RCE via object gadgets
- [ ] Complete **File Upload (Practitioner)**: `Content-Type` spoofing, path traversal in `Content-Disposition` filenames, uploading `.htaccess`/`web.config`, and polyglot image webshells

#### Client-Side, Auth, and Protocol Modules
- [ ] Complete **XSS (Practitioner)**: bypass tag/attribute blocklists, break out of JS strings/template literals, escape AngularJS/Vue sandboxes, and weaponize XSS to steal cookies/CSRF tokens or change account email
- [ ] Complete **CORS, CSRF, & WebSockets**: `Origin` reflection + credentials, `null` origin trust, CSRF `Referer`/token validation bypasses, `SameSite` Lax/Strict bypasses, and Cross-Site WebSocket Hijacking (CSWSH)
- [ ] Complete **JWT, OAuth 2.0, & Auth (Practitioner)**: `alg: none`, weak HMAC cracking, `jwk`/`jku` header injection, `kid` path traversal, OAuth `redirect_uri` flaws, and MFA/2FA logic bypasses
- [ ] Complete **HTTP Host Header & GraphQL**: password reset poisoning via `Host`/`X-Forwarded-Host`, routing-based SSRF, GraphQL introspection recovery, and batching/alias rate-limit bypasses
- [ ] Complete **Race Conditions**: limit-overrun and multi-endpoint state-machine races using Burp Repeater's single-packet attack (`Send group in parallel`)

**Done When:** You can solve Practitioner Mystery Labs without looking up the vulnerability category ahead of time—identifying the bug class purely by inspecting HTTP responses in Burp.

### Phase 3: Advanced — Expert Labs and BSCP Exam Preparation

In Phase 3, you tackle deep HTTP protocol quirks, deserialization gadget chains, prototype pollution, and timed 3-stage exam simulations.

- [ ] Master **HTTP Request Smuggling**: `CL.TE`, `TE.CL`, `TE.TE` obfuscation, `H2.CL` and `H2.TE` HTTP/2 downgrade smuggling, request tunneling, and smuggling to steal victim tokens or bypass front-end access controls
- [ ] Master **Web Cache Poisoning & Cache Deception**: unkeyed headers (`X-Forwarded-Host`, `X-Forwarded-Scheme`), unkeyed cookies/query parameters, fat `GET` requests, parameter cloaking, and cache-key normalization deception
- [ ] Master **Insecure Deserialization**: PHP gadget chains, Java `ysoserial` (`CommonsCollections`), Ruby YAML/Marshal gadgets, and building custom gadget chains
- [ ] Master **Prototype Pollution**: client-side DOM prototype pollution (`__proto__`, `constructor.prototype`) and server-side Node.js prototype pollution escalating to RCE via `child_process` gadgets
- [ ] Practice **LLM & Advanced SQLi/XSS/SSTI**: indirect prompt injection in web LLM integrations, strict WAF-bypassing XSS, and blind OOB SSTI/SQLi chains
- [ ] Run **BSCP (Burp Suite Certified Practitioner) Exam Drills**:
  1. **Master the 3-Stage Exam Chain:** **Stage 1 (Low-Priv Foothold: auth bypass, SQLi, XSS, CORS, or CSRF)** -> **Stage 2 (Admin Escalation: JWT, Host header, SSTI, Access Control, or Request Smuggling)** -> **Stage 3 (Arbitrary File Read / RCE: Deserialization, XXE, Command Injection, File Upload, or SSTI)**
  2. **Tune Your Burp Extensions:** Have `Autorize`, `Param Miner`, `JWT Editor`, and `HTTP Request Smuggler` configured and tested
  3. **Pass Timed Mock Exams:** Solve 2 full 3-stage Mystery Apps under a 4-hour timer without hints before booking BSCP

**Done When:** You consistently complete Expert labs and solve two randomized 3-stage Mystery Apps back-to-back within 3 hours using Burp Suite cleanly.

### Phase 4: Professional — From Labs to Original Web Research

After the labs, the next step is to understand new techniques early and adapt them.

- [ ] Rebuild one **published research technique** in a local test app, and explain each parser or browser behavior it depends on
- [ ] Write a small **Burp extension or BCheck** that automates a check you often do by hand
- [ ] Finish the [Web LLM attacks](https://portswigger.net/web-security/llm-attacks) topic, then continue with [AI and LLM Security](../Defensive%20Security/AI-and-LLM-Security.md)

**Portfolio Project:** Publish your Burp extension or BCheck with a vulnerable demo app, a safe version, and a short guide that shows when the check gives a wrong result.

**Done When:** Your check finds the bug in the vulnerable app, stays quiet on the safe version, and works for another person after they read your guide.

---

## How to Do It (Hands-On Methodology & Practice)

Follow these rules so PortSwigger labs translate directly into real pentests and bug bounties:

1. **Always check the Request/Response before reading hints:** Keep Burp Proxy open while clicking around the lab app. Look for hidden comments, cookies, JWTs, API calls, and reflection points.
2. **Use `Mystery Lab` mode as soon as you finish a topic:** Knowing beforehand that a lab is "SQL Injection" makes it 10x easier than real life. Randomizing the category via Mystery Labs builds true bug-hunting intuition.
3. **Save your own payload & methodology notes:** Whenever a Practitioner or Expert lab teaches a new trick (like single-packet race conditions or `H2.CL` smuggling), write a 5-line recipe in your personal notes.
4. **Practice Collaborator/OOB workflows early:** Note that Burp Collaborator requires Burp Suite Professional; if you are using **Burp Suite Community**, you can study the OOB mechanics in the lessons or test against local/free webhook/DNS catchers in self-hosted labs.

### Practical Burp Workflow Checklist

```text
1. Proxy -> Walk every page, login, registration, password reset, and profile update.
2. Target -> Review Site Map, JavaScript files, and interesting headers (Set-Cookie, X-Cache, Access-Control-*).
3. Repeater -> Send suspicious endpoints to Repeater; test one character/header at a time.
4. Intruder / Turbo Intruder -> Fuzz numeric IDs, parameters, or single-packet race groups.
5. Extensions -> Param Miner (unkeyed headers/params), JWT Editor (token tampering), HTTP Request Smuggler.
```

### Mapped TryHackMe Companion Rooms

Pair PortSwigger Academy modules with these TryHackMe rooms for proxy practice and full-box web exploitation:
- [Burp Suite Basics](https://tryhackme.com/room/burpsuitebasics) & [Burp Suite Repeater](https://tryhackme.com/room/burpsuiterepeater)
- [OWASP Juice Shop](https://tryhackme.com/room/owaspjuiceshop), [DVWA](https://tryhackme.com/room/dvwa), [WebGoat](https://tryhackme.com/room/webgoat)
- [SQLi Lab](https://tryhackme.com/room/sqlilab), [SQHell](https://tryhackme.com/room/sqhell), [Learn SSTI](https://tryhackme.com/room/learnssti)
- [NahamStore](https://tryhackme.com/room/nahamstore) — Bug-bounty-style multi-app web testing

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Only run Burp Suite active scans, Intruder brute-forces, or smuggling probes on PortSwigger labs or explicitly authorized targets:** Running HTTP Request Smuggling probes or automated Burp Active Scanner on random websites can corrupt live user sessions or poison real caches—which is illegal without permission.
- **Don't read the solution tab after 5 minutes:** Struggling for 20–30 minutes in Repeater is where pattern recognition actually grows. If you read the solution immediately, you memorize the answer instead of the debugging process.
- **Don't skip Apprentice labs thinking they are "too easy":** Apprentice labs teach the exact baseline primitives that Practitioner and Expert chains build on top of.
- **Don't skip writing down the root cause:** Knowing a payload worked isn't enough—ask yourself *why* the backend code failed to validate it, so you can spot variants on real targets.
- **Don't ignore Burp Community vs. Pro differences before BSCP:** Note that the BSCP exam permits Burp Suite Pro (including Collaborator and Active Scanner); check PortSwigger's current exam requirements before scheduling.

---

## Free Tools & Resources

- **Training Platform:** [PortSwigger Web Security Academy](https://portswigger.net/web-security) (100% free labs & topic guides)
- **Proxy:** [Burp Suite Community Edition](https://portswigger.net/burp/communitydownload), [OWASP ZAP](https://www.zaproxy.org/)
- **Key BApp Extensions:** `Param Miner`, `JWT Editor`, `HTTP Request Smuggler`, `Autorize`, `Turbo Intruder`
- **Exam Guide:** [PortSwigger BSCP Certification Overview](https://portswigger.net/web-security/certification)
- **Cheat Sheets:** [Pentest Book](https://pentestbook.six2dez.com/) & [PortSwigger XSS Cheat Sheet](https://portswigger.net/web-security/cross-site-scripting/cheat-sheet)

---

## How to Proceed Next

- **Broaden Full-Stack Web & API Skills:** Pair PortSwigger labs with [Web Application Security](Web-Application-Security.md) and [API and GraphQL Hacking](API-and-GraphQL-Hacking.md).
- **Apply Web Skills to Real-World Formats:** Continue into [Bug Bounty Methodology](Bug-Bounty-Methodology.md), [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md), and [HackTheBox Roadmap](HackTheBox-Roadmap.md) (CWES prep).
- **Cross-Links:** [Offensive Security Index](README.md) · [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking Guide](../Android%20Hacking/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
