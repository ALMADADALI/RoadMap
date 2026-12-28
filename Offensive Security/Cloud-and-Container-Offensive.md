# Cloud and Container Offensive Security Roadmap

Attacking cloud control planes (AWS, Azure, GCP), serverless functions, object storage, container runtimes (Docker), Kubernetes clusters, and CI/CD software supply chains in authorized lab environments.

---

## Overview (In Plain English)

Traditional pentesting assumes a company owns physical servers behind a corporate firewall. In the cloud, there is often no classic perimeter at all—instead, everything runs on **permissions (IAM policies)**, **APIs**, **temporary identity tokens**, **containers**, and **automated build pipelines**.

Think of cloud and container security like an apartment building with smart keycards:
- **Public Storage & Leaked Keys:** Someone accidentally left the building's master spreadsheet unlocked or committed an API key into a public GitHub repo.
- **Metadata SSRF (`169.254.169.254`):** A web app bug tricks a cloud VM into asking its own hypervisor, *"Hey, what temporary IAM keycard am I wearing right now?"* and handing it to the attacker.
- **IAM & Kubernetes Escalation:** A low-level developer role has one sneaky permission—like `iam:PassRole` or `pods/create`—that lets it launch a new server or pod wearing Admin credentials.
- **Container Escapes:** Breaking out of an overly privileged Docker container onto the underlying Linux host.

---

## Before You Start (Prerequisites)

Cloud and container attacks combine web exploitation, Linux internals, and identity permissions:

- [Security Fundamentals & Career](../Foundations/Security-Fundamentals-and-Career.md) — Identity, least privilege, and cloud shared responsibility basics
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Linux namespaces, cgroups, capabilities, processes, and mounts (the building blocks of containers)
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — HTTP/REST APIs, DNS, CIDR, and virtual private clouds (VPCs)
- [Web Application Security](Web-Application-Security.md) — SSRF, RCE, and deserialization bugs used to land initial cloud/container footholds
- [Privilege Escalation](Privilege-Escalation.md) — Local Linux capability and filesystem escalation concepts

---

## Step-by-Step Learning Path

### Phase 1: Beginner — Cloud Recon, Storage Misconfigs, and Metadata SSRF

In Phase 1, you learn how cloud identity works and how exposed storage buckets, leaked secrets, and Instance Metadata Service (IMDS) flaws give attackers their initial cloud foothold.

- [ ] Understand the **Cloud Shared Responsibility Model** and core identity objects across AWS (IAM Users, Roles, Policies, STS), Azure / Entra ID (Service Principals, Managed Identities, RBAC), and GCP (Service Accounts, IAM bindings)
- [ ] Enumerate **public object storage & exposed assets** in authorized labs: misconfigured AWS S3 buckets, Azure Blob containers, GCP buckets, and public snapshots/AMIs (`S3Scanner`, `S3Inspector`, `GCPBucketBrute`)
- [ ] Exploit **Instance Metadata Service (IMDS)** via SSRF or VM shell in lab environments: query `169.254.169.254` (understanding AWS IMDSv1 vs. IMDSv2 session-token protection, Azure `Metadata: true`, and GCP `Metadata-Flavor: Google`) to inspect temporary credentials
- [ ] Hunt for **leaked cloud secrets** in test repositories, `.env` files, and Terraform state files (`AKIA...`/`ASIA...` keys, GCP JSON keys) using `trufflehog` or `DumpsterDiver`

**Done When:** In a local or CloudGoat lab, you can verify a leaked or IMDS-retrieved AWS key using `aws sts get-caller-identity`, inspect its accessible S3 buckets safely, and explain why enforcing IMDSv2 blocks simple SSRF credential theft.

### Phase 2: Intermediate — Cloud IAM Escalation and Container Breakouts

In Phase 2, you move from initial low-privilege cloud keys or a container shell to administrative control over the cloud account or container host.

- [ ] Map and exploit **AWS IAM Privilege Escalation paths**: spot dangerous permissions like `iam:PassRole` + `ec2:RunInstances`/`lambda:CreateFunction`, `iam:CreatePolicyVersion`, `iam:AttachUserPolicy`, `iam:PutUserPolicy`, and `sts:AssumeRole` using `Pacu` and `ScoutSuite`
- [ ] Understand **Azure / Entra ID & GCP escalation**: abusing Azure Managed Identities, inherited `Contributor`/`Owner` RBAC roles, Graph API app permissions (`ROADtools`, `AADInternals`), and GCP `iam.serviceAccounts.actAs`
- [ ] Test **Serverless security**: event-data injection in AWS Lambda / Azure Functions / Cloud Functions, reading `/proc/self/environ` for execution role tokens, and checking writable function code/layers
- [ ] Perform **Docker Container Escapes** in isolated labs: detect you are inside a container (`/.dockerenv`, `/proc/1/cgroup`), escape `--privileged` containers, abuse a mounted `/var/run/docker.sock`, exploit dangerous capabilities (`CAP_SYS_ADMIN`, `CAP_SYS_PTRACE`), and understand `cgroups` `release_agent` escapes

**Done When:** You can complete at least two CloudGoat AWS IAM escalation scenarios and escape a misconfigured Docker lab container (via `docker.sock` or `--privileged`) onto the host VM.

### Phase 3: Advanced — Kubernetes Exploitation and CI/CD Supply Chain Attacks

In Phase 3, you target orchestrated container clusters and automated software pipelines.

- [ ] Enumerate the **Kubernetes attack surface**: unauthenticated Kubelet API (`10250`), exposed `etcd` (`2379`) holding plaintext secrets, Kubernetes Dashboard, and `kube-apiserver` RBAC misconfigurations
- [ ] Abuse **Pod & RBAC permissions**: extract mounted ServiceAccount tokens (`/var/run/secrets/kubernetes.io/serviceaccount/token`), run `kubectl auth can-i --list`, and escalate via `create/pods` (`hostPath`/`hostNetwork`/`hostPID`), `pods/exec`, `impersonate`, or `secrets` read access
- [ ] Trace **Managed Kubernetes to Cloud Control Plane pivots**: chain a compromised pod on EKS (IRSA / Node IAM role), GKE (Workload Identity / Metadata), or AKS (Managed Identity) into cloud account compromise
- [ ] Audit **CI/CD & Software Supply Chain risks**: GitHub Actions / GitLab CI workflow injection (`pull_request_target`, untrusted PR inputs), stealing runner OIDC/secrets, poisoning container registries/Helm charts, and escaping self-hosted runners

**Done When:** Inside a deliberately vulnerable Kubernetes lab, you can inspect your ServiceAccount token permissions, deploy or exec into a privileged/hostPath pod if RBAC permits, and explain how to harden both RBAC and CI/CD workflows.

### Phase 4: Professional — Cross-Cloud Attack Paths and Detection

A professional cloud test shows the path, the business impact, and the log entry that should have caught it.

- [ ] Chain **identity trust** across systems: CI/CD to cloud, cloud to cloud, and SaaS to cloud through OIDC and OAuth
- [ ] Test **serverless and managed services**, where the weakness is usually a wide role or an unsafe event source
- [ ] Pair every action with its **audit log** (CloudTrail, Azure Activity Log, or GCP Audit Logs), and note what was not logged

**Portfolio Project:** Complete three [CloudGoat](https://github.com/RhinoSecurityLabs/cloudgoat) scenarios in your own test account. For each one, publish the path, the log evidence, a detection, and a Terraform fix. Destroy the lab after use.

**Done When:** You can redeploy each scenario with your fix, show that the path is closed, and confirm that no paid resources are left running.

---

## How to Do It (Hands-On Methodology & Practice)

Follow a structured workflow when auditing cloud or container environments in a lab:

1. **Identify where you landed first:** Check environment variables (`env`), metadata endpoints (`169.254.169.254`), `/.dockerenv`, `/proc/1/cgroup`, `capsh --print`, and Kubernetes ServiceAccount paths (`/var/run/secrets/kubernetes.io/serviceaccount/`).
2. **Enumerate permissions quietly before taking actions:** Run `aws sts get-caller-identity`, `kubectl auth can-i --list`, or read-only `ScoutSuite` / `Pacu` enumeration before trying modifications.
3. **Never assume a container boundary equals a VM boundary:** Check mounted sockets (`/var/run/docker.sock`), host mounts (`mount`, `df -h`), and Linux capabilities immediately.
4. **Always spin up your own sandbox AWS/Docker/Minikube lab:** Cloud pentesting differs from HTB because you must never scan arbitrary cloud IP space or third-party buckets.

### Practical Command Playbook

```bash
# 1. Inside a compromised lab VM: check AWS IMDSv1 credentials (SSRF/shell)
curl http://169.254.169.254/latest/meta-data/iam/security-credentials/
curl http://169.254.169.254/latest/meta-data/iam/security-credentials/<RoleName>

# 2. Verify stolen AWS lab credentials & inspect S3
aws sts get-caller-identity
aws s3 ls s3://lab-target-bucket --no-sign-request

# 3. Inside a Docker container: inspect capabilities & socket mounts
capsh --print
ls -la /var/run/docker.sock

# Escape via mounted docker.sock (authorized lab only)
docker -H unix:///var/run/docker.sock run -v /:/host -it alpine chroot /host sh

# Escape a --privileged container by mounting host disk
mkdir /tmp/hostfs && mount /dev/sda1 /tmp/hostfs && chroot /tmp/hostfs

# 4. Inside a Kubernetes pod: check ServiceAccount permissions & cluster posture
TOKEN=$(cat /var/run/secrets/kubernetes.io/serviceaccount/token)
kubectl --token=$TOKEN auth can-i --list
kubectl --token=$TOKEN get pods,secrets --all-namespaces

# Audit container images & K8s CIS posture
trivy image target/app:latest
kube-bench
```

### Mapped TryHackMe & External Labs

#### TryHackMe Cloud, Container & Supply-Chain Rooms
- [Kubernetes Chall TDI 2020](https://tryhackme.com/room/kuberneteschalltdi2020)
- [Git Happens](https://tryhackme.com/room/githappens)
- [Git and Crumpets](https://tryhackme.com/room/gitandcrumpets)
- [OverlayFS](https://tryhackme.com/room/overlayfs)
- [Fortress](https://tryhackme.com/room/fortress)
- [The Great Escape](https://tryhackme.com/room/thegreatescape)

#### Dedicated Cloud Labs
- [Rhino Security Labs CloudGoat (AWS)](https://rhinosecuritylabs.com/aws/cloudgoat-vulnerable-design-aws-environment/)
- [GCPBucketBrute & GCP Labs](https://rhinosecuritylabs.com/gcp/google-cloud-platform-gcp-bucket-enumeration/)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Only test cloud accounts, buckets, and clusters you own or have explicit written authorization for:** Scanning random S3 bucket names, probing third-party cloud IPs, or using leaked keys found online on live company accounts is illegal—and cloud providers log every API call in CloudTrail with your source IP.
- **Check cloud provider Pentest Rules of Engagement first:** Even when you own an AWS/Azure/GCP account, some activities (DDoS/stress testing, DNS zone walking, attacking shared hypervisor layers) are prohibited by provider terms.
- **Don't run noisy `Pacu` brute-force modules without understanding CloudTrail:** Every failed `iam:List*` or `sts:AssumeRole` call creates an `AccessDenied` event in CloudTrail—easy for blue teams to spot immediately.
- **Don't push test secrets or temporary `.aws/credentials` files to GitHub:** Even a test key pushed to a public repo for 60 seconds gets scraped and abused by automated bots.
- **Don't deploy rogue `hostPath` pods or new IAM admin users during a client test without cleanup tracking:** Always log exact ARNs/pods created and remove them cleanly on sign-off.

---

## Free Tools & Resources

- **AWS / Multi-Cloud Labs & Enumeration:** [CloudGoat](https://rhinosecuritylabs.com/aws/cloudgoat-vulnerable-design-aws-environment/), [Pacu](https://github.com/RhinoSecurityLabs/pacu), [ScoutSuite](https://github.com/nccgroup/ScoutSuite), [AWS IAM Escalation Reference](https://rhinosecuritylabs.com/aws/aws-privilege-escalation-methods-mitigation/), [CloudPentestCheatsheets](https://github.com/dafthack/CloudPentestCheatsheets)
- **Storage & Secret Hunting:** [S3Scanner](https://github.com/sa7mon/S3Scanner), [DumpsterDiver](https://github.com/securing/DumpsterDiver), [TruffleHog](https://github.com/trufflesecurity/trufflehog)
- **Azure & GCP Tooling:** [ROADtools](https://github.com/dirkjanm/ROADtools), [AADInternals](https://github.com/Gerenios/AADInternals), [aws_pwn](https://github.com/dagrz/aws_pwn), [Nimbostratus](https://andresriancho.github.io/nimbostratus/)
- **Container & Kubernetes Auditing:** [CCAT (Cloud Container Attack Tool)](https://github.com/RhinoSecurityLabs/ccat), [Trivy](https://github.com/aquasecurity/trivy), [Kube-bench](https://github.com/aquasecurity/kube-bench), [KubeXray](https://github.com/jfrog/kubexray), [Peirates](https://github.com/inguardians/peirates), [CDK](https://github.com/cdk-team/CDK)

---

## How to Proceed Next

- **Secure What You Break:** Pair offensive cloud skills with [Cloud and Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md) and [Kubernetes and Container Security](../Defensive%20Security/Kubernetes-and-Container-Security.md).
- **Bridge Hybrid Networks:** Advance into [Red Teaming and Evasion](Red-Teaming-and-Evasion.md) and [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) for hybrid Entra ID / on-prem AD environments.
- **Find SSRF & Code Bugs:** Deepen your SSRF and CI/CD review skills in [Web Application Security](Web-Application-Security.md) and [Source Code Review for Pentesters](Source-Code-Review-for-Pentesters.md).
- **Cross-Links:** [Offensive Security Index](README.md) · [HackTheBox Roadmap](HackTheBox-Roadmap.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking Guide](../Android%20Hacking/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
