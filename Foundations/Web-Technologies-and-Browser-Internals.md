# Web Technologies & Browser Internals

## The big picture

More security bugs—and more bug bounties and corporate breaches—happen on the web than almost anywhere else. Before you can understand Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), CORS misconfigurations, or broken JWT authentication, you need to understand how a browser actually renders a page and talks to a backend API.

Think of a modern website like a restaurant:
- **HTML** is the skeleton of the dining room (walls, tables, buttons).
- **CSS** is the paint, lighting, and decor.
- **JavaScript & the DOM** are the waiters running around updating your table without rebuilding the restaurant.
- **HTTP, Cookies & JWTs** are the order tickets and wrist-stamps proving you already paid at the door.
- **Same-Origin Policy (SOP) & CORS** are the security guards making sure a shady restaurant across the street cannot reach over and read your receipt.

### See it happen

This is a real request to a small web server on our own computer, captured with `curl -v`. Lines with `>` were sent. Lines with `<` came back.

```console
> GET / HTTP/1.1
> Host: 127.0.0.1:8766
> User-Agent: curl/8.22.0
> Accept: */*
>
< HTTP/1.0 200 OK
< Server: BaseHTTP Python/3.15.0
< Date: Mon, 28 Dec 2026 07:06:28 GMT
< Content-Type: text/html; charset=utf-8
< Content-Length: 796
```

Look at the `Server` line. It tells every visitor which software runs here. Attackers read it too.

---

## Before you start

- **Prior Roadmaps:** [Networking & Protocols](./Networking-and-Protocols.md) and [Programming & Scripting](./Programming-and-Scripting.md).
- **Tools Needed:** Any modern browser with **Developer Tools** (`F12` -> Network, Console, Application/Storage tabs), `curl`, and optionally [Burp Suite Community Edition](https://portswigger.net/burp/communitydownload) or OWASP ZAP.

---

## The learning path

### Phase 1: HTML, CSS, JavaScript & the DOM

- [ ] **Read Basic HTML & Forms** — Know how tags, attributes (`href`, `src`, `onclick`), `<form action="..." method="POST">`, hidden inputs, and `<iframe>` elements work—and why user text inserted straight into HTML becomes dangerous.
- [ ] **Understand CSS Basics** — Know how selectors style elements and how untrusted styles/URLs can sometimes leak data or mislead users (clickjacking overlays).
- [ ] **Grasp the DOM (Document Object Model)** — Understand that browsers turn HTML into a live object tree (`document`) that JavaScript can read and change (`document.cookie`, `document.getElementById`, `innerHTML` vs safe `textContent`).
- [ ] **Inspect Traffic in Browser DevTools (`F12`)** — Use the **Elements**, **Console**, **Network** (filter `Fetch/XHR`), and **Application** (Cookies, `localStorage`, `sessionStorage`) tabs to see every request a webpage sends behind the scenes.

**You are ready to move on when...** you can open DevTools (`F12`) on any webpage, edit text live in the DOM, filter Network requests to find an API call, and inspect what cookies or `localStorage` keys the site saved.

### Phase 2: HTTP Requests, Cookies, Sessions & JWTs

- [ ] **Master Raw HTTP Requests & Responses** — Read a raw HTTP request line (`POST /api/login HTTP/1.1`), `Host` header, request body (form-encoded vs `application/json`), response status codes (`200`, `301/302`, `401`, `403`, `404`, `500`), and headers (`Set-Cookie`, `Location`, `Content-Type`).
- [ ] **Understand Why HTTP is Stateless (Sessions vs Cookies)** — HTTP forgets you after every request. Websites solve this by giving your browser a **Session ID** inside a `Cookie` header that maps to your user record on the server.
- [ ] **Know Essential Cookie Security Flags** — Understand what each flag stops:
  - `HttpOnly` -> JavaScript (`document.cookie`) cannot read the cookie (helps protect sessions during XSS).
  - `Secure` -> Browser sends the cookie only over HTTPS, never plain HTTP.
  - `SameSite=Lax` / `Strict` -> Controls whether cookies get sent on cross-site requests (defends against CSRF).
- [ ] **Dissect JWTs (JSON Web Tokens)** — Know the three Base64URL-encoded parts separated by dots (`header.payload.signature`). Remember: **the payload is readable by anyone—it is signed, not encrypted!** Understand why `localStorage` vs `HttpOnly` cookies trade off XSS vs CSRF exposure.

**You are ready to move on when...** you can decode a sample JWT's header and payload, explain what `HttpOnly`, `Secure`, and `SameSite` protect against, and read a raw HTTP request from top to bottom.

### Phase 3: Browser Security Boundaries, CORS & APIs (REST / GraphQL)

- [ ] **Master the Same-Origin Policy (SOP)** — Know the exact 3 parts of an **Origin**: `scheme` (`https`) + `host` (`app.example.com`) + `port` (`443`). Understand why `https://evil.com` cannot read responses from `https://bank.com` inside your browser, even if your browser holds valid cookies.
- [ ] **Understand CORS (Cross-Origin Resource Sharing)** — Learn how servers intentionally relax SOP using headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Credentials`), why `OPTIONS` preflight requests happen, and why reflecting arbitrary origins with `Allow-Credentials: true` leaks private user data.
- [ ] **Learn Key Browser Security Headers** — Recognize `Content-Security-Policy (CSP)`, `X-Frame-Options` / `frame-ancestors`, `Strict-Transport-Security (HSTS)`, and `X-Content-Type-Options: nosniff`.
- [ ] **Compare REST APIs vs GraphQL** — Understand REST endpoints (`/api/v1/users/42` with `GET`/`POST`/`PUT`/`DELETE`) vs GraphQL (`/graphql` single endpoint accepting `query` / `mutation` JSON payloads and introspection schemas).

**You are ready to move on when...** you can state whether two URLs share the same Origin, explain why CORS is a server-opted relaxation of SOP (not an access control replacement), and tell a REST request apart from a GraphQL query in DevTools.

### Phase 4: Modern Browser Security and Web Architecture

Browsers now include strong protections. Professionals know which ones to turn on and what they break.

- [ ] Deploy a **strict Content Security Policy** with nonces and Trusted Types, starting in report-only mode
- [ ] Understand **site isolation, COOP, COEP, CORP, and Fetch Metadata**, and which cross-site attacks they stop
- [ ] Build sign-in with **passkeys (WebAuthn)** and OAuth with PKCE, and learn where tokens should and should not be stored

**Portfolio Project:** Build a small app with passkey login, strict CSP, safe cookies, and Fetch Metadata checks. Publish an attack page that fails against it, with an explanation of each defense.

**You are ready to move on when...** your attack page works on the unprotected version, fails on the protected one, and you can name the exact control that stopped each attempt.

---

## Practice

### Safe Local Browser & `curl` Practice
```bash
# 1. Inspect exact HTTP request & response headers with curl
curl -i -s https://httpbin.org/cookies/set/lab_cookie/hello_world

# 2. Send a safe JSON POST request to a public echo testing service
curl -s -X POST https://httpbin.org/post \
  -H "Content-Type: application/json" \
  -d '{"user":"learner","role":"student"}'

# 3. Decode a sample JWT header and payload safely in Bash (never paste real prod tokens online!)
JWT="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0IiwibmFtZSI6ImFsaWNlIiwicm9sZSI6InVzZXIifQ.signature"
echo "$JWT" | cut -d'.' -f1,2 | tr '.' '\n' | while read part; do echo "$part" | base64 -d 2>/dev/null; echo; done
```

### Mini-Project: Map a Web App in DevTools (`F12`)
Launch a local vulnerable practice app (like OWASP Juice Shop in Docker from [Home Lab & Virtualization](./Home-Lab-and-Virtualization.md)) or use a TryHackMe web room. Open `F12` -> **Network**:
1. Log in as a test user and find the exact login `POST` request.
2. Check whether the server returned a `Set-Cookie` header or a JSON `token` (JWT).
3. Inspect the **Application** tab to see if the token landed in Cookies or `localStorage`, and note which security flags (`HttpOnly`, `Secure`, `SameSite`) are set.

### TryHackMe Hands-On Rooms
- [HTTP in Detail](https://tryhackme.com/room/httpindetail) — Requests, responses, headers, cookies, status codes
- [Walking An Application](https://tryhackme.com/room/walkinganapplication) — Using Browser DevTools (`View Source`, `Inspector`, `Debugger`, `Network`)
- [Web Fundamentals](https://tryhackme.com/room/webfundamentals) — How websites, servers, and browsers interact
- [WebAppSec 101](https://tryhackme.com/room/webappsec101) — Core web security concepts
- [JavaScript Basics](https://tryhackme.com/room/javascriptbasics) — Understanding client-side code
- [Burp Suite: The Basics](https://tryhackme.com/room/burpsuitebasics) & [Burp Suite: Repeater](https://tryhackme.com/room/burpsuiterepeater) — Intercepting and inspecting HTTP traffic in a lab
- [Juicy Details](https://tryhackme.com/room/juicydetails) — Analyzing web access logs from a simulated web attack

---

## Mistakes to avoid

- **Thinking `HttpOnly` or Hidden HTML Fields Prevent Server Hacking:** Users can edit hidden `<input type="hidden" value="price=1">` fields or forge cookies directly with `curl` or Burp Suite. The server must always validate everything on the backend.
- **Confusing JWT Encoding with Encryption:** Base64-decoding a JWT payload takes zero keys. Never put passwords, SSNs, or secret keys inside a standard JWT payload.
- **Misunderstanding CORS as a Firewall:** CORS only stops *browsers* from letting another site read responses. Anyone using `curl` or Python can ignore CORS headers completely—so sensitive endpoints still need real authentication and authorization.
- **Pasting Real Work/Personal JWTs into Random Online Decoders:** Decode production tokens offline using `jq`/Bash or CyberChef running locally, never random third-party websites.
- **Skipping DevTools and Jumping Straight to Scanners:** Knowing how to read the **Network** tab and Burp Repeater manually finds far more bugs than clicking "Auto-Scan."

---

## Free tools

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **MDN Web Docs (HTTP & Security)** | Clear, authoritative reference for HTML, JS, SOP, CORS, headers | [developer.mozilla.org](https://developer.mozilla.org/) |
| **Browser DevTools (`F12`)** | Built-in inspector for DOM, cookies, storage, and XHR/Fetch APIs | Built into Chrome / Firefox |
| **Burp Suite Community Edition** | Industry-standard HTTP intercepting proxy for authorized labs | [portswigger.net/burp](https://portswigger.net/burp/communitydownload) |
| **PortSwigger Web Security Academy** | Free world-class interactive web security labs | [portswigger.net/web-security](https://portswigger.net/web-security) |
| **jwt.io / Local Python** | Understanding JWT structure (use local CLI for sensitive tokens) | [jwt.io](https://jwt.io/) |

---

## What to learn next

- **Next in Foundations:** Make sure you understand how cryptography protects HTTP and JWTs in [Cryptography & PKI](./Cryptography-and-PKI.md), or check your cloud/container setup in [Git, Docker & Cloud Basics](./Git-Docker-and-Cloud-Basics.md).
- **Defensive Path:** Implement secure headers, CSP, and SDLC checks in [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md).
- **Offensive Path:** Dive straight into [Web Application Security](../Offensive%20Security/Web-Application-Security.md) and [PortSwigger Labs Roadmap](../Offensive%20Security/PortSwigger-Labs-Roadmap.md).
