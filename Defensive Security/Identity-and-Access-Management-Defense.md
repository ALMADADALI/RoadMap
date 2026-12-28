# Identity & Access Management Defense

## Overview (In Plain English)

Modern attackers rarely kick down the firewall door when they can simply **log in with someone else's keys**. Identity and Access Management (IAM) defense is the art of making sure every user, administrator, and service account only holds the exact keys they need—and that stolen credentials cannot silently walk straight to the crown jewels.

Think of a secure building: a visitor badge should never open the server room, a janitor's key should not open the vault, and anyone trying to enter the vault at 3:00 AM from another country should be stopped for extra verification. In corporate networks, **Active Directory (AD)** and cloud identity providers (**Microsoft Entra ID**, **Okta**, **AWS IAM**) are that building's badge system. If an attacker compromises an unguarded helpdesk account or an overly permissive certificate template, they own the entire company. This roadmap teaches you how to lock down AD, Kerberos, NTLM, AD CS, and cloud identity using tiering, phishing-resistant MFA, Conditional Access, and defender-side graph auditing.

---

## Before You Start (Prerequisites)

Before diving into IAM hardening, make sure you understand basic networking, Windows internals, and certificates:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — DNS, LDAP, Kerberos ports (`88`), SMB (`445`), and how clients talk to Domain Controllers
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Windows accounts, SIDs, groups, services, and basic PowerShell
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — hashes vs. tickets, symmetric/asymmetric keys, and digital certificates (essential for AD CS)
- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Principle of Least Privilege, Authentication vs. Authorization, and Defense in Depth

---

## Step-by-Step Learning Path

Follow these four phases in order. Do not skip directly to locking down production settings without understanding how authentication flows—breaking Kerberos or Conditional Access can lock out an entire organization.

### Phase 1: Core Identity Architecture, Tiering & Privileged Access

Understand who holds the keys, separate high-privilege accounts from daily browsing, and stop credential exposure on everyday laptops.

- [ ] Map the difference between **Authentication** (proving who you are), **Authorization** (what you can touch), and **Federation** (SSO via SAML 2.0 / OIDC / OAuth 2.0)
- [ ] Learn the **Active Directory Tiering Model** (Enterprise Access Model):
  - **Tier 0 (Control Plane)**: Domain Controllers, AD CS, Entra Connect, PKI, Identity/SIEM admins — compromise of Tier 0 equals full domain takeover
  - **Tier 1 (Server & App Plane)**: Member servers, databases, file shares, web servers
  - **Tier 2 (User & Workstation Plane)**: Laptops, desktops, printers, standard user accounts
- [ ] Enforce **Strict Tier Separation**: Tier 0 accounts never log into Tier 1 or Tier 2 machines (which stops credential theft via LSASS/Mimikatz on compromised workstations)
- [ ] Design **Privileged Access Workstations (PAWs)** — hardened, internet-restricted admin machines used exclusively for Tier 0/Tier 1 management
- [ ] Separate daily-driver accounts (`alice@corp.com`) from admin accounts (`adm-alice@corp.com`) and eliminate shared admin logins
- [ ] Inventory and manage **Service Accounts** (migrate legacy static-password service accounts to **gMSA — Group Managed Service Accounts**)

**Done When:** You can draw a clean diagram showing why a Domain Admin logging into a helpdesk workstation creates a lateral-movement path, and you have separated standard vs. admin accounts in your lab AD.

### Phase 2: Hardening Kerberos, NTLM, AD CS & Cloud Identity

Close the classic Windows and cloud identity abuse paths before attackers exploit them.

- [ ] Audit and reduce **NTLM** usage (disable NTLMv1/LM completely; monitor NTLMv2 traffic via `Audit NTLM` GPOs before enforcing SMB signing and EPA — Extended Protection for Authentication)
- [ ] Harden **Kerberos**:
  - Enable **AES-256** encryption and disable weak RC4/DES (`msDS-SupportedEncryptionTypes`) where legacy apps allow
  - Add Tier 0 and sensitive admins to the **Protected Users** security group (blocks NTLM, DES/RC4, delegation, and credential caching)
  - Audit and remove unnecessary **Unconstrained Delegation** and risky **Constrained / RBCD** permissions
  - Prevent **Kerberoasting** by enforcing 25+ character random passwords or migrating service accounts to **gMSA**
  - Prevent **AS-REP Roasting** by ensuring `Do not require Kerberos preauthentication` is never set
- [ ] Lock down **Active Directory Certificate Services (AD CS)** against ESC1–ESC8 attacks:
  - Disable `ENROLLEE_SUPPLIES_SUBJECT` (`CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT`) on templates that allow authentication
  - Require manager approval and authorized signatures on sensitive templates
  - Enable **EPA** and require HTTPS on AD CS Web Enrollment (`/certsrv`) to block NTLM relay (ESC8)
- [ ] Deploy **Phishing-Resistant MFA** (**FIDO2 / WebAuthn** hardware keys or Windows Hello for Business) for all admins first, then all users—avoid SMS/voice MFA and push-fatigue traps
- [ ] Configure **Conditional Access** policies (block legacy authentication protocols like IMAP/POP/Basic Auth, require compliant/managed devices for sensitive apps, enforce sign-in risk and impossible-travel controls)

**Done When:** Your lab Domain Controller enforces SMB signing, Protected Users is configured for admins, no accounts are AS-REP Roastable or running RC4-only Kerberos, and you can explain how FIDO2 defeats adversary-in-the-middle (AiTM) phishing proxies.

### Phase 3: Defender Graph Auditing & Continuous Monitoring

Think like an attacker before they arrive by mapping your own identity blast radius and alerting on suspicious identity behavior.

- [ ] Run **PingCastle** (`--healthcheck`) against a lab Active Directory domain and interpret risk categories (Stale Objects, Privileged Accounts, Trusts, Anomalies)
- [ ] Run **SharpHound + BloodHound** as a *defender* to find hidden attack paths (e.g., `GenericAll`, `WriteDacl`, `ForceChangePassword`, `DCSync` rights held by non-Tier-0 groups)
- [ ] Audit **Entra ID / Cloud IAM** permissions (over-privileged Global Admins, stale app registrations/service principals with secret credentials, risky OAuth consent grants)
- [ ] Configure identity alerting in your SIEM for high-signal events:
  - `4624` / `4625` (logon spikes, unusual logon types)
  - `4768` / `4769` (Kerberos TGT/TGS requests — RC4 `0x17` anomalies for Kerberoasting)
  - `4662` (`DS-Replication-Get-Changes-All` from non-DCs = **DCSync** alert)
  - `4728` / `4732` / `4756` (additions to Domain Admins / Enterprise Admins / privileged groups)
  - `5136` (Active Directory object modification, e.g., AdminSDHolder or ACL backdoors)
- [ ] Practice incident identity containment: safe **double `krbtgt` password reset** (at least 10+ hours apart), revoking cloud refresh tokens, and disabling compromised accounts cleanly

**Done When:** You can run PingCastle and BloodHound in a lab AD, identify at least three dangerous ACL/delegation paths, fix them cleanly, and verify the attack paths disappear on re-scan.

### Phase 4: Professional — Passwordless and Non-Human Identity

Most new attacks steal a session or a machine credential instead of guessing a password.

- [ ] Plan a **passkey rollout**: enrollment, lost devices, shared workstations, and account recovery. Recovery is usually the weakest step, so design it first
- [ ] Inventory **non-human identities** (service accounts, API keys, OAuth apps, CI runners, AI agents), and give each one an owner, an expiry date, and the least access it needs
- [ ] Apply **just-in-time access** for administrators and compare your design with [NIST SP 800-63-4](https://csrc.nist.gov/pubs/sp/800/63/4/final)

**Portfolio Project:** Build a lab with an open-source identity provider such as Keycloak: passkey sign-in, role-based access, timed admin access, and alerts for new OAuth grants. Document your recovery process.

**Done When:** You can remove one person or one service from every connected system within minutes, and prove that old sessions and tokens no longer work.

---

## How to Do It (Hands-On Practice)

### 1. Defender Audit Checks with PowerShell (Read-Only Lab Checks)

Run these safe, read-only Active Directory PowerShell checks on a Domain Controller or management box with RSAT installed to spot common weaknesses before an attacker does:

```powershell
# 1. Find users vulnerable to AS-REP Roasting (Kerberos Pre-Auth disabled)
Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true} -Properties DoesNotRequirePreAuth |
  Select-Object Name, SamAccountName, Enabled

# 2. Find Kerberoastable user accounts (non-krbtgt users with ServicePrincipalNames)
Get-ADUser -Filter {ServicePrincipalName -ne "$null"} -Properties ServicePrincipalName, PasswordLastSet |
  Where-Object {$_.SamAccountName -ne "krbtgt"} |
  Select-Object Name, SamAccountName, PasswordLastSet, ServicePrincipalName

# 3. Find computers configured for dangerous Unconstrained Kerberos Delegation (excluding DCs)
Get-ADComputer -Filter {TrustedForDelegation -eq $true -and PrimaryGroupID -ne 516} |
  Select-Object Name, DNSHostName

# 4. Verify Protected Users group membership for Tier-0 admins
Get-ADGroupMember -Identity "Protected Users" | Select-Object Name, SamAccountName
```

### 2. Detecting Kerberoasting & DCSync in Logs

Look for these high-signal patterns when auditing Windows Security logs:
- **Kerberoasting Indicator**: Event ID `4769` where `Ticket Encryption Type` is `0x17` (RC4-HMAC) requested by a workstation account against multiple service SPNs in a short window.
- **DCSync Indicator**: Event ID `4662` with Object Type `{19195a5b-6da0-11d0-afd3-00c04fd930c9}` and Properties `{1131f6aa-9c07-11d1-f79f-00c04fc2dcd2}` or `{1131f6ad-9c07-11d1-f79f-00c04fc2dcd2}` where the Subject Account is **not** a Domain Controller (`DC$`) or Entra Connect server.

### 3. Hands-On Labs (TryHackMe & Local AD Lab)

Build a local 2-VM Active Directory lab (1 Windows Server DC + 1 Windows 10/11 client) and use these TryHackMe rooms to see how attacks work so you can verify your defenses block them:
- [Attacktive Directory](https://tryhackme.com/room/attacktivedirectory) — Learn how AS-REP Roasting, Kerberoasting, and DCSync look so you know exactly what controls block them
- [VulnNet: Roasted](https://tryhackme.com/room/vulnnetroasted) — Understand SPN/AS-REP misconfigurations and weak service passwords
- [VulnNet: Active](https://tryhackme.com/room/vulnnetactive) — Practice spotting AD misconfigurations and privilege escalation paths
- [Password Security](https://tryhackme.com/room/passwordsecurity) — Password policies, entropy, and credential defense

---

## How NOT to Do It (Mistakes & Traps)

- **Putting Domain Admins in Local Administrators on workstations**: The single fastest way to turn one phishing click on a laptop into total domain compromise. Never push Tier 0 groups into Tier 2 via GPO `Restricted Groups`.
- **Using push-notification MFA without number matching**: Attackers bombard sleepy employees with 20 MFA prompts at 2:00 AM ("MFA fatigue") until someone taps "Approve." Use FIDO2 hardware keys or at minimum number-matching + app/location context.
- **Turning off NTLM or RC4 overnight without auditing**: Legacy scanners, printers, or older Java/Linux integrations still quietly rely on NTLM or RC4. Always run in **Audit Mode** first, inspect logs, fix legacy apps, and then enforce.
- **Resetting `krbtgt` twice in 5 minutes**: During a Golden Ticket incident, resetting `krbtgt` twice back-to-back breaks active Kerberos tickets across the domain. Wait at least **10 hours** (or >1 TGT lifetime) between the first and second reset.
- **Ignoring AD CS because "it's just the certificate server"**: AD CS issues certificates that authenticate directly to Kerberos (`PKINIT`). An unpatched ESC1/ESC8 template is equivalent to handing out Domain Admin passwords.
- **Letting OAuth app consents stay wide open in Entra ID / Google Workspace**: Users clicking "Accept" on malicious third-party OAuth apps grants persistent API access to email and files without stealing a single password. Restrict user consent to verified apps and require admin approval.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **PingCastle** | Fast AD security health check & scoring | [pingcastle.com](https://www.pingcastle.com/) |
| **BloodHound (CE)** | Graph analysis of hidden AD & Azure/Entra attack paths | [github.com/SpecterOps/BloodHound](https://github.com/SpecterOps/BloodHound) |
| **Locksmith** | Automated auditing and remediation guidance for AD CS ESC1–ESC13 | [github.com/jakehildreth/Locksmith](https://github.com/jakehildreth/Locksmith) |
| **Purple Knight** | Free AD & Entra ID posture assessment tool by Semperis | [purple-knight.com](https://www.purple-knight.com/) |
| **Microsoft Tiered Access Model** | Official architecture guide for Enterprise Access (Control/Management/Data planes) | [learn.microsoft.com](https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model) |
| **Maester** | PowerShell test framework to monitor Entra ID & Conditional Access drift | [maester.dev](https://maester.dev/) |

---

## How to Proceed Next

- Learn how attackers abuse AD so you can test your own hardening safely in [Active Directory & Windows Attacks](../Offensive%20Security/Active-Directory-and-Windows-Attacks.md)
- Pair identity controls with endpoint telemetry (`4624`, `4662`, `4769`, Sysmon) in [Endpoint Security, EDR & Sysmon](./Endpoint-Security-EDR-and-Sysmon.md)
- Build centralized alerting rules for identity attacks in [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) and [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md)
