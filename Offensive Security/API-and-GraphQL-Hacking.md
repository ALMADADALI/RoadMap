# API and GraphQL Hacking Roadmap

A beginner-friendly, hands-on playbook for testing REST and GraphQL APIs—covering OWASP API Top 10 flaws, broken object-level authorization (BOLA/IDOR), function-level bypasses, mass assignment, GraphQL introspection/batching, and OAuth2/JWT workflows in Burp Suite and Postman.

> **Authorization Only:** Only test APIs you own or have explicit written permission to assess (such as PortSwigger labs, OWASP crAPI, or an authorized bug bounty scope). Never probe production endpoints, enumerate user IDs, or fuzz rate limits without authorization.

---

## Overview (In Plain English)

Modern web apps and mobile apps rarely send whole HTML pages back and forth anymore. Instead, the frontend (browser or phone app) talks to a backend server using **APIs** (usually JSON over HTTP, or **GraphQL**).

Because APIs are meant to be consumed by code rather than humans, developers often assume nobody is looking closely at the raw requests. They might hide an admin button in the UI without checking permissions on the API endpoint, trust whatever user ID the client sends, or leave an entire GraphQL schema exposed so an attacker can read every query and mutation the backend supports.

API hacking is mostly about **speaking directly to the backend**—capturing the JSON or GraphQL traffic in a proxy, reading how the app handles identity and objects, and asking: *"What happens if I change this ID, add this field, or call this endpoint as a different user?"*

---

## Before You Start (Prerequisites)

Build these fundamentals first so API requests, tokens, and proxy workflows feel natural:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), status codes, headers, and TLS
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Reading JSON, writing quick Python `requests` scripts, and parsing responses
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Base64 encoding vs. signing/encryption (crucial for understanding JWTs)
- [Web Application Security](Web-Application-Security.md) — Basic proxy interception and web vulnerability concepts
- [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md) — Getting comfortable with Burp Proxy, Repeater, and Intruder

---

## Step-by-Step Learning Path

Work through these four phases in order. Do not rush to automated scanners before you can spot an authorization bug by hand in Burp Repeater.

### Phase 1: Beginner — REST Anatomy, Postman, Burp, and BOLA/BFLA

- [ ] Learn the difference between REST endpoints, HTTP verbs (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and JSON/XML payloads.
- [ ] Configure a clean proxy chain: Postman or `curl` -> Burp Suite (`127.0.0.1:8080`) -> target API lab.
- [ ] Import an OpenAPI / Swagger (`swagger.json` / `openapi.json`) specification into Postman and send all endpoints through Burp to populate your Site Map.
- [ ] Test for **BOLA / IDOR (API1:2023)** by creating two test accounts (User A and User B) and swapping resource IDs (`user_id`, `order_id`, `uuid`) across requests.
- [ ] Test for **BFLA (Broken Function Level Authorization — API5:2023)** by calling admin-only routes (`/api/admin/users`, `DELETE /api/users/12`) using a standard user's token.
- [ ] Check for **Excessive Data Exposure** by inspecting full JSON responses (the UI might show only `username`, while the API returns `email`, `password_hash`, `internal_notes`, or `ssn`).

> **Done When:** You can import a Swagger/OpenAPI file into Postman, route traffic through Burp Suite, and reliably verify BOLA and BFLA flaws between two test users on OWASP crAPI or vAPI without guessing blindly.

### Phase 2: Intermediate — JWT, OAuth2, Mass Assignment, and Rate Limits

- [ ] Decode and analyze **JWTs** (`header.payload.signature`): test `alg: none`, weak HMAC secrets, `kid` injection, and RS256-to-HS256 key confusion.
- [ ] Audit **OAuth 2.0** flows for `redirect_uri` bypasses, missing `state` CSRF checks, authorization code reuse, and implicit token leaks in browser history or `Referer` headers.
- [ ] Test for **Mass Assignment (API3:2023)** by adding privileged fields (`"role":"admin"`, `"is_verified":true`, `"balance":9999`) to `POST`, `PUT`, or `PATCH` JSON bodies.
- [ ] Probe **HTTP Method Tampering & Content-Type Switching** (e.g., changing `POST` to `PUT`, or `application/json` to `application/x-www-form-urlencoded` to bypass validation).
- [ ] Check **Unrestricted Resource Consumption (API4:2023)** safely in labs: missing pagination limits (`?limit=100000`), OTP brute-force via IP rotation headers (`X-Forwarded-For`), and business-logic flow skipping.
- [ ] Automate repetitive auth-matrix checks using Burp's **Autorize** extension (replay User A's traffic with User B's or unauthenticated cookies/tokens).

> **Done When:** You can set up Burp Autorize to test an entire API collection in one pass, catch at least one mass-assignment or JWT flaw, and explain how OAuth `redirect_uri` validation fails.

### Phase 3: Advanced — GraphQL, API Gateway Bypasses, and Chaining

- [ ] Understand **GraphQL** building blocks: single endpoint (`/graphql`, `/api/graphql`), **Queries** (reads), **Mutations** (writes), **Subscriptions**, and **Fragments**.
- [ ] Test for **Introspection exposure** and reconstruct schemas when introspection is disabled using field suggestion error messages (e.g., with `clairvoyance`).
- [ ] Exploit **GraphQL Batching & Aliasing** to bypass naive per-HTTP-request rate limits (sending 100 login/OTP guesses inside one JSON array or 100 aliased mutations).
- [ ] Identify **GraphQL-specific BOLA and DoS** patterns: traversing nested object relationships (`user -> orders -> paymentMethod`) to reach unauthorized fields, or deeply nested circular queries.
- [ ] Test **SSRF and Injection inside APIs (API7:2023)**—webhook URLs, PDF/invoice generators, file-import URLs, and JSON-backed SQL/NoSQL injection.
- [ ] Hunt **Shadow / Deprecated API Versions (API9:2023)**: compare `/api/v1/` and `/api/v2/` endpoints where older versions lack modern auth or rate-limiting middleware.

> **Done When:** You can map an undocumented GraphQL API, execute an aliased/batched check in a lab, and chain an API discovery finding (like a leaked internal endpoint or ID) into a verified vulnerability.

### Phase 4: Professional — Testing Whole API Ecosystems

Real companies run hundreds of APIs. Professionals test the trust between them, not only single endpoints.

- [ ] Build an **authorization matrix** (role × object × action) and automate it, so every endpoint is checked with every test account
- [ ] Test **service-to-service trust**: gRPC, message queues, internal gateways, webhooks, and token scopes that are too wide
- [ ] Test **business flows** end to end, such as refunds, invites, trials, and approvals, where each single request looks valid

**Portfolio Project:** Pick an open-source API you run locally. Publish its authorization matrix, an automated test script, your findings, and a pull request or patch for one weakness.

> **Done When:** Your script finds an authorization bug you added on purpose, and gives no false alarms on the fixed version.

---

## How to Do It (Hands-On Practice)

### 1. Essential Burp + Postman Workflow

```bash
# Step 1: Proxy curl requests directly through Burp Suite (ignore lab self-signed cert with -k)
curl -x http://127.0.0.1:8080 -k https://target.local/api/v1/users/101 \
  -H "Authorization: Bearer <USER_A_JWT>"

# Step 2: Check for common OpenAPI / Swagger / GraphQL endpoints with ffuf (in lab)
ffuf -u https://target.local/FUZZ \
  -w /usr/share/seclists/Discovery/Web-Content/api/api-endpoints.txt \
  -mc 200,201,301,302,401,403
```

### 2. GraphQL Introspection & Alias Batching Examples (Lab Only)

```graphql
# Standard GraphQL Introspection Query (paste into InQL / Burp Repeater)
query IntrospectionQuery {
  __schema {
    types {
      name
      fields {
        name
        args { name type { name kind } }
      }
    }
  }
}
```

```graphql
# GraphQL Aliasing Concept (test rate-limiting in a safe lab like DVGA)
mutation {
  try1: login(username: "admin", password: "password1") { token }
  try2: login(username: "admin", password: "password2") { token }
  try3: login(username: "admin", password: "123456") { token }
}
```

### 3. JWT Quick Check Workflow

```bash
# Inspect JWT header/payload locally without sending tokens to third-party websites
python3 -c "import sys,base64,json; p=sys.argv[1].split('.'); print(json.loads(base64.urlsafe_b64decode(p[0]+'==')), json.loads(base64.urlsafe_b64decode(p[1]+'==')))" "<YOUR_JWT>"

# Test weak HMAC secret on a lab token with hashcat (mode 16500)
hashcat -a 0 -m 16500 jwt.txt /usr/share/wordlists/rockyou.txt
```

### 4. Recommended Free Labs

- **PortSwigger Web Security Academy:**
  - [API Testing Labs](https://portswigger.net/web-security/api-testing)
  - [GraphQL API Vulnerabilities Labs](https://portswigger.net/web-security/graphql)
  - [JWT Attacks](https://portswigger.net/web-security/jwt) & [OAuth 2.0 Authentication](https://portswigger.net/web-security/oauth)
- **Local Vulnerable API Labs (Docker):**
  - [OWASP crAPI (Completely Ridiculous API)](https://github.com/OWASP/crAPI) — Realistic modern REST + microservices lab
  - [vAPI (Vulnerable Adversely Programmed Interface)](https://github.com/roottusk/vapi) — Covers all OWASP API Top 10 categories with Postman collections
  - [DVGA (Damn Vulnerable GraphQL Application)](https://github.com/dolevf/Damn-Vulnerable-GraphQL-Application) — Focused GraphQL exploitation and defense
- **TryHackMe:** [OWASP API Security Top 10](https://tryhackme.com/room/owaspapisecuritytop10) & [JWT Security](https://tryhackme.com/room/jwtsecurity)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Pasting real client or bounty JWTs into public online decoders:** Websites like `jwt.io` are handy for dummy lab tokens, but pasting sensitive production tokens into third-party sites can leak credentials or session data. Decode locally in Burp (`JWT Editor`) or Python.
- **Running high-thread `ffuf` or `sqlmap` against live APIs without checking rate limits:** APIs often trigger autoscaling costs, account lockouts, or WAF bans—or worse, write garbage records into real customer databases.
- **Assuming `403` on `GET` means `POST`/`PUT`/`DELETE` are protected too:** Many developers put auth middleware only on the default route or method. Always verify every verb on the endpoint.
- **Ignoring `Content-Type` and API versioning:** Testing `/api/v2/profile` and walking away misses `/api/v1/profile` or `/mobile/api/profile`, which often lack newer security fixes.
- **Deleting or modifying another user's real data during a BOLA test:** Never prove BOLA by overwriting or deleting a real person's account. Create two accounts you own, or perform a harmless `GET` on your second test account and stop.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **OWASP API Security Top 10** | Canonical checklist of modern API flaw classes | [owasp.org/API-Security](https://owasp.org/API-Security/) |
| **Burp Suite Community + InQL + Autorize** | Proxy, GraphQL schema extraction, automated auth-matrix testing | [portswigger.net/burp](https://portswigger.net/burp) |
| **Postman / Insomnia** | Importing OpenAPI/Swagger specs and managing auth environments | [postman.com](https://www.postman.com/) |
| **Kiterunner** | Context-aware API route discovery using OpenAPI wordlists | [github.com/assetnote/kiterunner](https://github.com/assetnote/kiterunner) |
| **GraphQL Voyager / Clairvoyance** | Visualizing schemas and recovering disabled introspection | [github.com/nikitastupin/clairvoyance](https://github.com/nikitastupin/clairvoyance) |
| **jwt_tool** | Auditing and tampering with JWT signing and header claims | [github.com/ticarpi/jwt_tool](https://github.com/ticarpi/jwt_tool) |

---

## How to Proceed Next

1. Complete the PortSwigger API, GraphQL, and JWT Practitioner labs in [PortSwigger Labs Roadmap](PortSwigger-Labs-Roadmap.md).
2. Apply this workflow to real-world scoping and reporting in [Bug Bounty Methodology](Bug-Bounty-Methodology.md).
3. Learn how API backends actually enforce auth in code with [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md), or examine mobile API clients in [Mobile App Pentesting (iOS and Android)](Mobile-App-Pentesting-iOS-and-Android.md).
4. See how defenders design and gate APIs in [AppSec and DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md).
