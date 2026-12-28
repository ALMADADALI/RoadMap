# Cryptography & PKI

## The big picture

Cryptography is what stops anyone on public Wi-Fi from reading your passwords, guarantees that a software update truly came from Microsoft or Ubuntu, and proves a website is really your bank. Yet confusing encoding, hashing, and encryption is one of the most common mistakes in both software development and beginner security work.

Think of it with three simple everyday objects:
- **Encoding (Base64, Hex)** is like translating English into Morse code—anyone with the chart can read it instantly; it provides **zero security**.
- **Hashing (SHA-256)** is like turning a potato into mashed potatoes—you can verify it came from that exact recipe, and it is virtually impossible to turn mashed potatoes back into the original potato (**one-way**).
- **Encryption (AES, RSA)** is like locking a message inside a safe—only someone with the right key can unlock and read it (**two-way with a secret key**).

This roadmap walks you cleanly through ciphers, password hashing, digital signatures, and TLS/PKI certificates without drowning you in advanced math.

![A digital signature. The sender signs with a private key. Anyone checks it with the public key. If the message changed, the check fails.](../images/digital-signature.svg)

### See it happen

This is real output from OpenSSL 3.5. We signed a letter, checked it, changed `100` to `900`, and checked it again.

```console
$ openssl dgst -sha256 -sign private.pem -out letter.sig letter.txt
$ openssl dgst -sha256 -verify public.pem -signature letter.sig letter.txt
Verified OK

$ printf 'Pay Maya 900 dollars\n' > letter.txt
$ openssl dgst -sha256 -verify public.pem -signature letter.sig letter.txt
Verification failure
```

---

## Before you start

- **Prior Roadmaps:** [Networking & Protocols](./Networking-and-Protocols.md) (especially HTTP/TLS) and [Programming & Scripting](./Programming-and-Scripting.md).
- **Tools Needed:** `openssl` CLI (built into Linux/macOS and Git Bash on Windows), Python 3, and [CyberChef](https://gchq.github.io/CyberChef/).

---

## The learning path

### Phase 1: Encoding vs Hashing vs Encryption

- [ ] **Draw Hard Lines Between the Three** — Never call Base64 "encryption" and never call SHA-256 "encryption." Encoding is for transport (no key); hashing is for integrity (one-way); encryption is for confidentiality (keyed).
- [ ] **Recognize Common Encodings** — Spot Base64 (`=` padding, `A-Za-z0-9+/=`), Hex (`0-9a-f`), and URL encoding (`%20`, `%2F`) instantly in logs and web traffic.
- [ ] **Understand Cryptographic Hashing Properties** — Know what deterministic output, preimage resistance (cannot reverse), and collision resistance (two files shouldn't share a hash) mean.
- [ ] **Know Broken vs Modern Hash Functions** — Avoid `MD5` and `SHA-1` for security integrity checks (collisions exist); use `SHA-256`, `SHA-512`, `SHA-3`, or `BLAKE2`/`BLAKE3`.
- [ ] **Learn HMAC (`HMAC-SHA256`)** — Understand why combining a secret key with a hash proves both integrity and authenticity (preventing attackers from tampering with messages or cookies).

**You are ready to move on when...** you can look at a Base64 string, an MD5/SHA-256 file checksum, and an encrypted ciphertext and explain which ones are reversible, which require a key, and why.

### Phase 2: Symmetric, Asymmetric & Password Cryptography

- [ ] **Understand Symmetric Encryption (`AES`, `ChaCha20`)** — Know that the same secret key encrypts and decrypts, making it super fast for files, disks, and HTTPS data streams.
- [ ] **Compare Cipher Modes (ECB vs CBC vs AEAD)** — Understand why **ECB** leaks visual patterns, why **CBC** needs random IVs and is fragile without authentication, and why **AEAD modes (`AES-GCM`, `ChaCha20-Poly1305`)** are the modern default (confidentiality + integrity tag together, never reuse a nonce/IV with the same key).
- [ ] **Understand Asymmetric (Public-Key) Crypto (`RSA`, `ECC`)** — Know that a **public key** encrypts or verifies signatures, while a **private key** decrypts or creates signatures. Compare `RSA` (2048–4096-bit, needs `OAEP`/`PSS` padding) with smaller, faster `ECC` (`Curve25519` / `Ed25519`, `P-256`).
- [ ] **Grasp Diffie-Hellman (ECDHE) & Forward Secrecy** — Understand how two strangers agree on a shared secret over a public network, and why **Perfect Forward Secrecy (PFS)** ensures stolen server private keys cannot decrypt old recorded traffic.
- [ ] **Master Proper Password Hashing** — Understand why fast hashes (`SHA-256`) are terrible for user passwords (GPUs guess billions per second) and why apps must use unique per-user **salts** + slow, memory-hard KDFs: **Argon2id** (best), **scrypt / bcrypt**, or **PBKDF2-HMAC-SHA256**.

**You are ready to move on when...** you can explain why TLS uses *both* asymmetric crypto (to verify identity and agree on a session key) and symmetric crypto (to encrypt the actual data), and why storing passwords with salted `Argon2id` defeats rainbow tables and GPU cracking.

### Phase 3: Digital Signatures, PKI & TLS Certificates

- [ ] **Trace Digital Signatures** — Follow how signing works: hash the message -> encrypt/sign the digest with the sender's **private key** -> anyone verifies with the sender's **public key**. Used in JWTs (`RS256`/`ES256`/`EdDSA`), SSH keys, Windows/Linux package signing, and TLS.
- [ ] **Read an X.509 Certificate** — Identify the Subject, **SAN (Subject Alternative Name)**, Issuer, Validity dates, Public Key, Key Usage, and CA signature.
- [ ] **Follow the PKI Chain of Trust** — Trace `Root CA` (pre-installed in your OS/browser) -> `Intermediate CA` -> `Leaf/Server Certificate`.
- [ ] **Understand Certificate Revocation & Automation** — Know what CRLs, OCSP, OCSP Stapling, and automated short-lived certs (ACME / Let's Encrypt) solve when a private key leaks.
- [ ] **Spot Real-World PKI Mistakes** — Recognize self-signed certs in production, expired intermediate certs, weak TLS 1.0/1.1 protocols, and misconfigured internal Active Directory Certificate Services (AD CS).

**You are ready to move on when...** you can inspect a website's TLS certificate chain with `openssl s_client`, read its SAN and issuer, and generate an `Ed25519` SSH keypair on your own machine.

### Phase 4: Post-Quantum Migration and Crypto Agility

A large quantum computer could break RSA and elliptic curves. Attackers can store encrypted data today and open it later.

- [ ] Learn the **new standards**: ML-KEM ([FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)) for key exchange, and ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for signatures. AES-256 and SHA-2 stay in use
- [ ] Know the **timeline**: [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final), final since October 2026, sets out the move away from RSA and elliptic curves, with 2030 and 2035 as the key years
- [ ] Automate **certificate renewal**: public TLS certificates are limited to 200 days since March 2026, and the limit falls to 47 days in March 2029

**Portfolio Project:** Create a crypto inventory for your home lab: every protocol, algorithm, key size, certificate, expiry date, and owner. Add a migration plan that starts with data that must stay secret the longest.

**You are ready to move on when...** you can list every place your lab uses RSA or elliptic curves, and replace one certificate with no downtime and no manual step.

---

## Practice

### Safe OpenSSL & SSH Key Commands
```bash
# 1. Generate a modern Ed25519 SSH keypair (safe local practice)
ssh-keygen -t ed25519 -C "lab-workstation" -f ~/.ssh/id_ed25519_lab

# 2. Hash a test string and Base64-encode/decode safely
printf "hello-security" | sha256sum
printf "hello-security" | base64
printf "aGVsbG8tc2VjdXJpdHk=" | base64 -d

# 3. Inspect a live HTTPS site's certificate chain and TLS version
openssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null

# 4. Inspect a local X.509 certificate file in human-readable form
openssl x509 -in server.crt -noout -text
```

### Mini-Project: Decode & Verify in CyberChef
1. Open [CyberChef](https://gchq.github.io/CyberChef/) in your browser.
2. Take a sample text, apply **To Base64**, then **To Hex**, and practice reversing the recipe step-by-step.
3. Use **Generate All Hashes** on a single word, change one letter to uppercase, and observe the **avalanche effect** (the entire hash changes completely).

### TryHackMe Hands-On Rooms

1. **Core Concepts & Ciphers**
   - [Cryptography for Dummies](https://tryhackme.com/room/cryptographyfordummies) — Symmetric vs asymmetric, hashing, signatures
   - [Encryption - Crypto 101](https://tryhackme.com/room/encryptioncrypto101) — RSA, AES, Diffie-Hellman, PGP, SSH keys
2. **Hash Identification & Password Security**
   - [Crack the hash](https://tryhackme.com/room/crackthehash) — Identifying MD5, SHA, bcrypt, and salted hashes
   - [Crack The Hash Level 2](https://tryhackme.com/room/crackthehashlevel2) — Wordlists, rules, and harder hash formats
   - [Password Security](https://tryhackme.com/room/passwordsecurity) — Password hygiene, entropy, and cracking defenses
   - [Brute It](https://tryhackme.com/room/bruteit) · [Agent Sudo](https://tryhackme.com/room/agentsudoctf) — Practical auth and hash challenges

---

## Mistakes to avoid

- **Rolling Your Own Crypto:** Never invent a custom XOR cipher or homemade encryption function for real applications—subtle math or timing flaws break homemade crypto fast. Always use vetted libraries (`libsodium`, OpenSSL, Python `cryptography`).
- **Using Base64 or URL Encoding to "Hide" Secrets:** Base64 takes 1 second to decode. Never treat encoded config values, JWT payloads, or API tokens as secret.
- **Reusing Nonces/IVs with AES-GCM:** Reusing the same nonce with the same key in `AES-GCM` completely destroys confidentiality and integrity.
- **Ignoring Certificate Warnings in Production:** Clicking *"Accept Risk and Continue"* teaches users bad habits and blinds them to real Man-in-the-Middle attacks. Fix the certificate chain properly.
- **Storing Passwords with Fast Hashes or No Salt:** Using `MD5(password)` or `SHA256(password)` lets attackers crack millions of leaked passwords in minutes using GPU wordlists.

---

## Free tools

| Category | Tools & References |
| :--- | :--- |
| **Crypto Toolkits & CLI** | [OpenSSL](https://www.openssl.org/), [CyberChef](https://gchq.github.io/CyberChef/), [wolfSSL](https://www.wolfssl.com/) |
| **Disk Encryption** | [VeraCrypt](https://www.veracrypt.fr/), [BitLocker](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/), FileVault |
| **Certificate Authorities** | [Let's Encrypt (ACME)](https://letsencrypt.org/), [IdenTrust](https://www.identrust.com/), [Comodo](https://www.comodoca.com/), internal AD CS |
| **Email & File Encryption** | GPG/PGP ([gnupg.org](https://gnupg.org/)), [Virtru](https://www.virtru.com/), [Proofpoint](https://www.proofpoint.com/), [AxCrypt](https://www.axcrypt.net/) |
| **Password Auditing** | `hashcat`, `john` (for auditing weak password policies in authorized labs) |
| **Free Course** | Stanford Cryptography I (Dan Boneh) on Coursera (audit free) |

---

## What to learn next

- **Next in Foundations:** Pull everything together into your career and portfolio strategy in [Certifications, Portfolio & Job Hunt](./Certifications-Portfolio-and-Job-Hunt.md).
- **Defensive Path:** Apply TLS, JWT, and password-hashing controls in [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md) and inspect encrypted traffic metadata in [Network Defense & PCAP Analysis](../Defensive%20Security/Network-Defense-and-PCAP-Analysis.md).
- **Offensive Path:** Test authentication, JWTs, and weak TLS/AD CS in [Web Application Security](../Offensive%20Security/Web-Application-Security.md) and [Active Directory & Windows Attacks](../Offensive%20Security/Active-Directory-and-Windows-Attacks.md).
