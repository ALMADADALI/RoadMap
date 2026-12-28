# Kubernetes & Container Security

## Overview (In Plain English)

Containers let developers package an application with its exact libraries so it runs identically everywhere, and **Kubernetes (K8s)** is the traffic controller that schedules, scales, and heals thousands of those containers across servers.

Think of a container like a **shipping container** on a cargo ship: it keeps apps tidy and separated, *but* all containers on the same node still share the **same ship hull**—the **Linux kernel**. If a container runs as `root` with extra kernel privileges and a bug exists in the app, an attacker can break out of that shipping container right onto the underlying host and hijack every other container on that node.

This roadmap teaches you how to shrink container attack surfaces using minimal base images, scan images before they ever ship, lock down Kubernetes Pods with Pod Security Standards (`non-root`, read-only filesystems, dropped capabilities), restrict cluster permissions with **RBAC** and **NetworkPolicies**, and catch runtime breakouts with **Falco**.

---

## Before You Start (Prerequisites)

Get comfortable with Linux namespaces, basic Docker usage, and cloud fundamentals first:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Linux processes, `root` vs. non-root UIDs, permissions, and systemd
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — TCP/UDP ports, DNS, TLS, and firewall rules
- [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md) — IAM least privilege, cloud metadata APIs (IMDS), and shared responsibility
- [Vulnerability Management & Patching](./Vulnerability-Management-and-Patching.md) — Understanding CVEs, SBOMs, and image scanning

---

## Step-by-Step Learning Path

Securing containers works in three stages: **Build time** (the image itself), **Deploy time** (cluster rules & permissions), and **Runtime** (watching live behavior).

### Phase 1: Container Image Hardening & Supply Chain Scanning

Make sure every container starts clean, minimal, and non-privileged before it reaches a cluster.

- [ ] Understand what a container actually is under Linux (**cgroups** for resource limits, **namespaces** for isolation, **capabilities** instead of all-or-nothing `root`)
- [ ] Replace bloated base images (`ubuntu:latest`) with **Minimal / Distroless / Scratch / Alpine** images—if `curl`, `bash`, and `gcc` are not inside the container, attackers have far fewer tools after RCE
- [ ] Use **Multi-Stage Dockerfiles** so compilers, build secrets, and `.git` directories never survive into the final production image
- [ ] Set a non-root **`USER`** inside the `Dockerfile` (`USER 10001:10001`), never leave the default `USER root`
- [ ] Scan images automatically in CI/CD with **Trivy** or **Grype** (blocking `CRITICAL`/`HIGH` fixed CVEs and exposed secrets)
- [ ] Pin images by immutable **SHA-256 digest** (`image@sha256:...`) instead of mutable tags like `:latest`, and explore **Cosign** image signing + SBOM verification

**Done When:** You can rewrite a bloated `Dockerfile` into a multi-stage, non-root image, scan it with Trivy, and verify zero `CRITICAL` CVEs and zero embedded secrets.

### Phase 2: Kubernetes Cluster, RBAC & Pod Hardening

Lock down what Pods can do on the node and who (or what ServiceAccount) can talk to the Kubernetes API.

- [ ] Harden **Kubernetes RBAC** (Role-Based Access Control):
  - Avoid `cluster-admin` bindings except for break-glass admin access
  - Never grant wildcard permissions (`verbs: ["*"]`, `resources: ["*"]`) or unguarded `pods/exec`, `secrets` read, or `impersonate` across namespaces
  - Set `automountServiceAccountToken: false` on Pods that do not need to call the Kubernetes API
- [ ] Enforce **Pod Security Standards (PSS)** via built-in **Pod Security Admission (PSA)** at the `restricted` profile (or `baseline` minimum) on application namespaces:
  - `runAsNonRoot: true`
  - `allowPrivilegeEscalation: false`
  - `privileged: false` (never mount `/var/run/docker.sock` or `hostPath: /` into normal workloads!)
  - `readOnlyRootFilesystem: true` (mount explicit `emptyDir` only where temp writes are needed)
  - `capabilities: { drop: ["ALL"] }`
- [ ] Configure **NetworkPolicies** (using a supporting CNI like **Cilium** or **Calico**): default-deny ingress/egress per namespace, then explicitly allow only required Pod-to-Pod ports and DNS (`53`)
- [ ] Protect **Secrets** & **Metadata**: use external secret managers (HashiCorp Vault / AWS Secrets Manager + External Secrets Operator) instead of plain Base64 `Secret` YAML in Git, and block Pod access to cloud **IMDS (`169.254.169.254`)**

**Done When:** You have a `restricted`-compliant Pod manifest with `readOnlyRootFilesystem`, dropped capabilities, `automountServiceAccountToken: false`, and a default-deny `NetworkPolicy` applied in a local `kind` or `minikube` cluster.

### Phase 3: Admission Control & Runtime Threat Detection

Block insecure manifests automatically and alert the second someone spawns a shell or tries a container escape.

- [ ] Enforce policy-as-code at deploy time using **Kyverno** or **OPA Gatekeeper** (e.g., reject any Deployment missing resource limits, using `:latest`, or requesting `privileged: true`)
- [ ] Enable **Kubernetes Audit Logging** on the API server (`kube-apiserver`) and ship logs to your SIEM to spot suspicious `kubectl exec`, `secrets` listing, or rogue `DaemonSet` creation
- [ ] Deploy **Falco** (or **Tetragon** / **Tracee**) using eBPF kernel probes to detect live container threats:
  - Interactive shell spawned inside a container (`bash` / `sh` via `kubectl exec` or web RCE)
  - Unexpected outbound network connections (crypto mining pools, reverse shells)
  - Reads of sensitive host files (`/etc/shadow`, `/var/run/secrets/kubernetes.io/serviceaccount/token`)
- [ ] Practice **Container Incident Containment**: cordon/drain compromised nodes or quarantine pods via NetworkPolicy rather than blindly deleting Pods (which destroys volatile forensics!)

**Done When:** Falco fires an alert in your lab cluster when you `kubectl exec` a shell into a running Pod or try to read `/etc/shadow` inside a container.

### Phase 4: Professional — Multi-Tenant Platforms and Trusted Delivery

Platform teams must let many groups share clusters without trusting each other fully.

- [ ] Choose an **isolation level** (namespace, dedicated nodes, sandboxed runtime, or separate cluster) by asking what happens if one tenant is fully compromised
- [ ] Allow only **signed images with provenance** by checking Sigstore signatures at admission
- [ ] Use **short-lived workload identity** instead of stored cloud keys, and practice a cluster upgrade and an `etcd` restore

**Portfolio Project:** Build a lab cluster with two tenants, default-deny networking, signature checks, and Falco alerts. Publish the manifests and an attack test that tries to cross from one tenant to the other.

**Done When:** An unsigned image is rejected, tenant A cannot reach tenant B, and both attempts appear in your logs.

---

## How to Do It (Hands-On Practice)

### 1. Hardened Pod SecurityContext Template

Apply this baseline inside your `Deployment` or `Pod` spec to block most container-escape and post-exploitation techniques:

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: hardened-web-app
  namespace: prod-app
spec:
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      image: ghcr.io/example/web-app@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop:
            - ALL
      resources:
        limits:
          cpu: "500m"
          memory: "256Mi"
      volumeMounts:
        - name: tmp-dir
          mountPath: /tmp
  volumes:
    - name: tmp-dir
      emptyDir: {}
```

### 2. Default-Deny NetworkPolicy (Start Here Per Namespace)

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: prod-app
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
```

### 3. Cluster Auditing & Image Scanning Commands

```bash
# Audit your local K8s cluster against CIS Benchmarks using kube-bench
kubectl apply -f https://raw.githubusercontent.com/aquasecurity/kube-bench/main/job.yaml

# Scan a live cluster for RBAC, pod security, and image CVEs in one pass with Kubescape or Trivy
trivy k8s --report summary cluster

# Find any ClusterRoleBindings granting cluster-admin
kubectl get clusterrolebindings -o json | jq -r '.items[] | select(.roleRef.name=="cluster-admin") | .metadata.name'
```

### 4. Hands-On Labs (TryHackMe & Local `kind` Cluster)

- [Kubernetes Challenge (kuberneteschalltdi2020)](https://tryhackme.com/room/kuberneteschalltdi2020) — Practice inspecting Kubernetes misconfigurations and RBAC
- [The Great Escape](https://tryhackme.com/room/thegreatescape) — Understand Docker socket & container breakout risks
- [OverlayFS](https://tryhackme.com/room/overlayfs) — Learn why kernel hygiene and patching matter on container hosts
- **Local Free Cluster**: Install `kind` (Kubernetes in Docker) + `cilium` + `kyverno` + `falco` on a Linux VM to test every policy above safely offline

---

## How NOT to Do It (Mistakes & Traps)

- **Mounting `/var/run/docker.sock` or `hostPath: /` into a convenience Pod**: Mounting the Docker/containerd socket gives that container full root control over the entire host node—equivalent to `privileged: true`.
- **Running Kubernetes with flat Pod networking (no NetworkPolicies)**: By default, Kubernetes lets *every* Pod talk to *every* other Pod in *every* namespace—plus the cloud metadata server. One compromised marketing website Pod can immediately scan internal databases.
- **Confusing Base64 Kubernetes `Secrets` with encryption**: Kubernetes `Secrets` are simply Base64-encoded strings unless **etcd encryption at rest** and strict RBAC are configured. Never commit `Secret` YAML files to Git!
- **Deleting a compromised Pod immediately during an incident**: Deleting a Pod wipes its writable container layer and kills the live process evidence. First isolate it with a quarantine `NetworkPolicy`, capture logs/process state (`kubectl logs`, node-level snapshot), and then terminate.
- **Ignoring `kube-system` or `ServiceAccount` token mounts**: Almost every Pod automatically gets a ServiceAccount token mounted at `/var/run/secrets/kubernetes.io/serviceaccount/token`. Set `automountServiceAccountToken: false` wherever API access isn't required.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Trivy (`trivy k8s`)** | Scan images, manifests, RBAC, and live clusters | [trivy.dev](https://trivy.dev/) |
| **Kubescape** | CNCF Kubernetes posture, NSA/CISA & MITRE ATT&CK K8s scanning | [kubescape.io](https://kubescape.io/) |
| **kube-bench** | Automated CIS Kubernetes Benchmark checks | [github.com/aquasecurity/kube-bench](https://github.com/aquasecurity/kube-bench) |
| **Kyverno** | Kubernetes-native policy engine (no Rego required) | [kyverno.io](https://kyverno.io/) |
| **Falco** | CNCF eBPF runtime security & threat detection for containers/hosts | [falco.org](https://falco.org/) |
| **Cilium** | eBPF-based CNI with identity-aware L3–L7 NetworkPolicies & Hubble visibility | [cilium.io](https://cilium.io/) |

---

## How to Proceed Next

- See how attackers enumerate and break out of misconfigured clusters in [Cloud & Container Offensive](../Offensive%20Security/Cloud-and-Container-Offensive.md)
- Pair container runtime defense with CI/CD pipeline gates in [AppSec & DevSecOps](./AppSec-and-DevSecOps.md)
- Expand cloud IAM, CloudTrail, and infrastructure baseline hardening in [Cloud & Infrastructure Hardening](./Cloud-and-Infrastructure-Hardening.md)
