# Cloud & Infrastructure Hardening

Modern companies run on AWS/Azure/GCP accounts, virtual servers, Docker containers, and Kubernetes clusters—often spun up in minutes with default settings that expose keys or storage buckets to the whole internet. This playbook covers **Zero Trust** architecture, **CIS Benchmarks**, risk-based **vulnerability management**, **IAM least privilege**, **CloudTrail/GuardDuty** monitoring, and **Docker/Kubernetes hardening**.

---

## Overview (In Plain English)

Back in the old days, companies put one big firewall around an office building and trusted everything inside it. Today, there is no single "inside"—your code runs in cloud accounts, remote laptops connect from coffee shops, and containers spin up and vanish every hour.

**Cloud & Infrastructure Hardening** means shrinking the attack surface *before* anyone breaks in. Instead of hoping your firewall catches every attacker, you lock every layer down so even if one password leaks or one web app gets popped, the attacker hits brick walls: they can't reach metadata credentials (`IMDSv2`), they can't escalate IAM permissions, they can't escape a non-root read-only container, and **CloudTrail / GuardDuty** screams the instant they try.

---

## Before You Start (Prerequisites)

Build these basics before locking down cloud IAM, OS baselines, and Kubernetes clusters:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — Understand VPCs/subnets, security groups, TLS, DNS, and private vs. public IPs.
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Know Linux capabilities, file permissions, systemd, Windows Services, UAC, and disk encryption.
- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Grasp Least Privilege, Zero Trust, and Defense-in-Depth.
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Understand KMS keys, TLS certs, and SSH key hygiene.

---

## Step-by-Step Learning Path

Work from foundational OS/network baselines and patching, to cloud IAM and audit telemetry, to container and Kubernetes runtime hardening.

---

### Phase 1: Zero Trust, CIS Benchmarks & Vulnerability Management

In plain English, you cannot secure servers you don't know exist, and leaving old protocols or unpatched CVEs sitting around gives attackers free entry. Phase 1 gets your baseline infrastructure clean.

#### Zero Trust Architecture (NIST SP 800-207)
- **Assume Breach**: Never trust a laptop or server just because it sits on the "corporate LAN" or VPN.
- **Five Practical Pillars**:
  1. **Strong Identity**: Phishing-resistant MFA (FIDO2/WebAuthn) + Conditional Access.
  2. **Device Posture**: Full-disk encryption on, OS patched, EDR agent healthy before granting access.
  3. **Microsegmentation**: Security groups, host firewalls, and service-to-service mTLS so one compromised web server cannot talk directly to every internal database.
  4. **Least Privilege & Just-in-Time (JIT)**: Grant admin rights only when needed and expire them automatically.
  5. **Continuous Telemetry**: Log every auth and configuration change centrally.

#### CIS Benchmarks & OS Hardening
- Apply **CIS Benchmarks** systematically (Level 1 = safe general server baseline; Level 2 = high-security environments):
  - Kill legacy/insecure protocols: disable `SMBv1`, `LLMNR`, `NetBIOS`, `TLS 1.0/1.1`, Telnet, and `SSH` password/root login.
  - Enforce disk encryption (`BitLocker`, `FileVault`, `LUKS`), host firewalls (`ufw`/`nftables`/Windows Defender Firewall), and application allowlisting (`AppLocker` / `WDAC`) where feasible.
  - Automate drift checking with **Ansible**, **OpenSCAP**, or **Wazuh SCA** so servers don't quietly drift out of compliance over time.

#### Vulnerability Management Lifecycle
1. **Asset Discovery & Inventory**: Maintain a live list of every server, cloud account, container, and public IP.
2. **Authenticated & Unauthenticated Scanning**: Run **OpenVAS (Greenbone)**, **Nessus**, **Qualys**, or **Nexpose** *with credentials* (authenticated scans see missing local packages/registry patches that external scans completely miss).
3. **Risk-Based Prioritization**: Never sort blindly by CVSS score alone—combine **EPSS** (exploit probability), **CISA KEV** (actually exploited in the wild right now), internet exposure, and business criticality.
4. **Patch & Compensating Controls**: Enforce clear SLAs (e.g., internet-facing CISA KEV in 48–72 hours), apply virtual patches (WAF/IPS) if a legacy app requires a weekend maintenance window, and always re-scan to verify the fix stuck.

#### Phase 1 Checklist
- [ ] Explain the difference between authenticated and unauthenticated vulnerability scanning—and why unauthenticated scans miss half the picture.
- [ ] Prioritize three sample CVEs using **CISA KEV + EPSS + Exposure** instead of raw CVSS alone.
- [ ] Complete [OpenVAS](https://tryhackme.com/room/openvas) and [Nessus](https://tryhackme.com/room/rpnessusredux).
- [ ] Complete [UltraTech](https://tryhackme.com/room/ultratech1), [Polkit (PwnKit)](https://tryhackme.com/room/polkit), [Sudo Vulns: Baron Samedit](https://tryhackme.com/room/sudovulnssamedit), [CVE-2021-41773](https://tryhackme.com/room/cve202141773), and [Solar, exploiting log4j](https://tryhackme.com/room/solar) to see why fast patching and least-privilege `sudo` save fleets.

> **Done When:** You can run a credentialed vulnerability scan, filter noise down to the highest real-world risks using KEV/EPSS, and harden a Linux or Windows server baseline against CIS Level 1 checks.

---

### Phase 2: Cloud Security (IAM, CloudTrail & GuardDuty)

In plain English, in the cloud, **IAM permissions are the new network firewall**. One leaked API key or overly permissive role (`*:*`) lets an attacker read your databases or spin up 500 crypto-miners from anywhere on Earth.

#### Identity & Access Management (IAM) Least Privilege
- **Kill Static Long-Lived Keys**: Replace permanent `AWS_ACCESS_KEY_ID` keys with short-lived temporary tokens via **IAM Roles** and **OIDC federation** (e.g., GitHub Actions assuming a role via OIDC instead of storing static secrets).
- **Protect Root & Break-Glass Accounts**: Hardware MFA on root, zero root access keys, and monitor every single root login as a P1 alert.
- **Guardrails at Org Level**: Use AWS **Service Control Policies (SCPs)** or Azure Policy to forbid disabling CloudTrail, block public S3 buckets account-wide, and restrict unused regions.
- **Audit Over-Privileged Roles**: Hunt `*:*`, `iam:PassRole`, and `sts:AssumeRole` escalation chains using **IAM Access Analyzer**, **Prowler**, or **ScoutSuite**.

#### Cloud Telemetry & Posture Hardening
- **Audit Logs (`CloudTrail`, Azure Activity Logs, GCP Cloud Audit Logs)**: Enable multi-region Organization trails, enable log file integrity validation, and ship logs into a **separate locked-down security log-archive account** so an attacker who owns an app account cannot erase their tracks.
- **Threat Detection (`GuardDuty` / `Security Hub` / `Defender for Cloud`)**: Alert immediately on `ConsoleLogin` without MFA, `DeleteTrail` / `StopLogging`, unusual EC2 DNS/crypto-mining traffic, and VPC Flow Log anomalies.
- **Must-Do Cloud Defaults**:
  - Turn on S3 Block Public Access at the account level.
  - Enforce **IMDSv2** (`HttpTokens=required`) on EC2 instances to block SSRF metadata credential theft (`169.254.169.254`).
  - Encrypt EBS, RDS, and storage buckets with KMS, and ban `0.0.0.0/0` ingress on SSH (`22`), RDP (`3389`), and database ports.

#### Phase 2 Checklist
- [ ] Explain how **IMDSv2** stops classic SSRF attacks from stealing EC2 IAM credentials.
- [ ] Explain why CloudTrail logs should be shipped to an isolated security archive account.
- [ ] Review an IAM policy JSON snippet and tighten `*` actions/resources down to least privilege.
- [ ] Run **Prowler** or **ScoutSuite** concepts against a test/sandbox cloud config (or review sample findings) to prioritize top misconfigurations.

> **Done When:** You can audit an AWS/Azure IAM policy for privilege escalation paths, design a multi-account CloudTrail logging guardrail, and lock down public storage and metadata endpoints.

---

### Phase 3: Container & Kubernetes Hardening

In plain English, containers share the host Linux kernel—if you run a container as `root` with extra privileges or mount the Docker socket, a container breakout hands over the entire host node. Phase 3 locks down both images and cluster runtime.

#### Container Image & Runtime Security
- **Minimal Base Images**: Use `distroless` or `alpine` with multi-stage builds so compilers, `curl`, `bash`, and package managers never ship to production.
- **Non-Root & Read-Only**: Set `USER 10001` in your `Dockerfile`, drop all Linux capabilities (`--cap-drop=ALL`), mount the root filesystem read-only (`readOnlyRootFilesystem: true`), and **never** mount `/var/run/docker.sock` inside untrusted workloads.
- **Image & IaC Scanning**: Scan container images and Kubernetes YAML/Terraform manifests in CI/CD with **Trivy** or **Anchore / Grype** before deploy.

#### Kubernetes Cluster Hardening
- **Control Plane & Nodes**: Encrypt `etcd` at rest, lock down `kube-apiserver` network access, disable anonymous auth, and audit clusters against the CIS Kubernetes Benchmark using **`kube-bench`**.
- **RBAC & ServiceAccounts**: Never hand out `cluster-admin` to app pods; set `automountServiceAccountToken: false` on pods that don't need to call the Kubernetes API.
- **Pod Security Standards (PSS)**: Enforce the `Restricted` profile via namespace labels—blocking `privileged: true`, `hostPID`, `hostNetwork`, and `hostPath` mounts.
- **NetworkPolicies & Runtime Detection**: Apply default-deny ingress/egress `NetworkPolicy` per namespace so pods can only talk to intended services; run eBPF runtime monitoring (**Sysdig Falco** or Tetragon) to alert if someone opens an interactive shell or reads `/etc/shadow` inside a live container.

#### Phase 3 Checklist
- [ ] Write or refactor a `Dockerfile` to use multi-stage builds and a non-root `USER`.
- [ ] Scan a public container image and a sample Kubernetes manifest directory using `trivy image` and `trivy config`.
- [ ] Explain what `privileged: true`, `hostPath`, and `/var/run/docker.sock` allow an attacker to do on a node.
- [ ] Complete [Kubernetes Challenge](https://tryhackme.com/room/kuberneteschalltdi2020) and inspect how Falco detects suspicious runtime pod behavior.

> **Done When:** You can scan images and K8s YAML for high/critical CVEs and misconfigurations with Trivy, enforce non-root `Restricted` Pod Security Standards, and explain how NetworkPolicies + Falco contain a compromised pod.

### Phase 4: Professional — Multi-Account Cloud Architecture

Senior cloud work is about limits that hold even when one team makes a mistake.

- [ ] Design a **landing zone**: separate accounts or subscriptions for production, development, logging, and security tooling
- [ ] Enforce **organization guardrails** (AWS SCPs, Azure Policy, or GCP Organization Policy) that block public storage, disabled logging, and unapproved regions
- [ ] Replace long-lived access keys with **workload identity federation** (OIDC) for CI/CD, and test a **break-glass** account that raises an alert every time it is used

**Portfolio Project:** Write a small landing zone in Terraform with a central log account, three guardrails, and keyless deployment from GitHub Actions. Include a diagram and a cost estimate.

> **Done When:** You can try to turn off logging or create a public bucket as an administrator of the development account, and the guardrail stops you.

---

## How to Do It (Hands-On Workflow & Practice)

### 1. Fast Container & Kubernetes Hardening Checks (Trivy + Kube-bench)
```bash
# Scan a container image for High/Critical OS and library CVEs
trivy image --severity HIGH,CRITICAL nginx:latest

# Scan Kubernetes YAML / Terraform / Dockerfiles for misconfigurations before deploying
trivy config --severity HIGH,CRITICAL ./k8s-manifests/

# Audit a Kubernetes node against the CIS Kubernetes Benchmark
kube-bench run --targets node,master
```

### 2. Hardened Kubernetes Pod Security Snippet (Copy-Paste Baseline)
```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
  capabilities:
    drop:
      - ALL
  seccompProfile:
    type: RuntimeDefault
```
Pair with `automountServiceAccountToken: false` on the PodSpec unless the app specifically talks to the Kubernetes API.

### 3. AWS Hardening Quick-Audit Checklist (CLI)
```bash
# Verify S3 Account-Level Public Access Block is enabled
aws s3control get-public-access-block --account-id <ACCOUNT_ID>

# Check an EC2 instance requires IMDSv2 (HttpTokens = required)
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,MetadataOptions.HttpTokens]" --output table

# Verify CloudTrail multi-region trail and log file validation
aws cloudtrail describe-trails --query "trailList[].[Name,IsMultiRegionTrail,LogFileValidationEnabled]" --output table
```

### TryHackMe Hands-On Practice
1. **Vulnerability Management & Scanning**
   - [OpenVAS](https://tryhackme.com/room/openvas) — Scanning hosts, interpreting findings, and prioritizing remediation
   - [Nessus](https://tryhackme.com/room/rpnessusredux) — Credentialed & unauthenticated vulnerability assessments
2. **Infrastructure & Linux/Service Hardening Context**
   - [UltraTech](https://tryhackme.com/room/ultratech1) — Infrastructure enumeration and hardening lessons
   - [Polkit (PwnKit)](https://tryhackme.com/room/polkit) · [Sudo Vulns: Baron Samedit](https://tryhackme.com/room/sudovulnssamedit) — Why timely OS patching & least-privilege `sudo` matter
   - [CVE-2021-41773](https://tryhackme.com/room/cve202141773) — Apache path traversal & patch verification
   - [Solar, exploiting log4j](https://tryhackme.com/room/solar) — Third-party dependency risk & emergency mitigation
3. **Kubernetes & Cloud-Native Security**
   - [Kubernetes Challenge](https://tryhackme.com/room/kuberneteschalltdi2020) — Auditing and securing container/Kubernetes workloads

---

## How NOT to Do It (Common Analyst & Engineering Mistakes)

1. **Treating CVSS 9.8+ as the only priority while ignoring CISA KEV & exposure**:
   - *Why it fails*: Patching an internal-only CVSS 9.8 bug with zero public exploit while leaving an internet-facing CVSS 7.5 KEV RCE unpatched gets you breached first.
   - *Do this instead*: Prioritize **Internet-facing + CISA KEV + high EPSS** first.
2. **Leaving `0.0.0.0/0` open on SSH (`22`), RDP (`3389`), or Kubernetes API (`6443`) "temporarily"**:
   - *Why it fails*: Shodan and automated botnets scan the entire IPv4 space every few minutes; "temporary" rules get forgotten and brute-forced.
   - *Do this instead*: Use VPNs, Bastion/SSM Session Manager, Tailscale, or strict allowlisted admin CIDRs—and alert automatically if `0.0.0.0/0` appears on management ports.
3. **Shipping long-lived IAM static access keys in `.env` files or CI variables**:
   - *Why it fails*: One leaked repo or CI log compromises your cloud account permanently until someone manually rotates the key.
   - *Do this instead*: Use short-lived **IAM Roles** and **OIDC federation** everywhere.
4. **Running containers as `root` or mounting `/var/run/docker.sock` for convenience**:
   - *Why it fails*: Giving a container the Docker socket is equivalent to giving it root on the host server.
   - *Do this instead*: Enforce `runAsNonRoot: true`, `capabilities.drop: ["ALL"]`, `readOnlyRootFilesystem: true`, and Pod Security Standards (`Restricted`).
5. **Running vulnerability scans without re-scanning after patching**:
   - *Why it fails*: Teams mark tickets "Done" after `apt upgrade`, only to miss a service that wasn't restarted or a config flag that stayed vulnerable.
   - *Do this instead*: Always require a post-patch verification scan before closing a vulnerability ticket.

---

## Free Tools & Resources

| Domain | Tools & References |
| :--- | :--- |
| **Vulnerability Scanners** | [OpenVAS](https://www.openvas.org/), [Nessus](https://www.tenable.com/products/nessus), [Qualys VM](https://www.qualys.com/), [Nexpose](https://www.rapid7.com/products/nexpose/) |
| **Container & K8s Scanning** | [Trivy](https://github.com/aquasecurity/trivy), [Kube-bench](https://github.com/aquasecurity/kube-bench), [Anchore](https://anchore.com), [KubeXray](https://github.com/jfrog/kubexray) |
| **Runtime & Cloud Security** | [Sysdig Falco](https://sysdig.com), [Aqua](https://www.aquasec.com), [Prisma Cloud](https://www.paloaltonetworks.com), [Netskope](https://www.netskope.com), Prowler, ScoutSuite |
| **Patch & Endpoint Encryption** | [BitLocker](https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/bitlocker-drive-encryption?view=windows-11), [VeraCrypt](https://www.veracrypt.fr), [SolarWinds Patch Manager](https://www.solarwinds.com), [Ivanti Patch](https://www.ivanti.com) |

---

## How to Proceed Next

- Dive deeper into Pod Security, RBAC, and Falco runtime defense in [Kubernetes & Container Security](./Kubernetes-and-Container-Security.md).
- Build a disciplined patching and risk-prioritization program in [Vulnerability Management & Patching](./Vulnerability-Management-and-Patching.md).
- Harden identity and Active Directory / cloud SSO in [Identity & Access Management Defense](./Identity-and-Access-Management-Defense.md).
- Secure CI/CD build inputs before deployment in [AppSec & DevSecOps](./AppSec-and-DevSecOps.md) and study attacker paths in [Cloud & Container Offensive](../Offensive%20Security/Cloud-and-Container-Offensive.md).
