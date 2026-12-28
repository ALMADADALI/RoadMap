# Git, Docker & Cloud Basics

## Overview (In Plain English)

Modern companies do not install apps manually on one dusty server in a closet anymore. Developers store code in **Git**, package applications into lightweight **Docker containers**, and run everything on cloud platforms like **AWS, Azure, or GCP**. Whether you want to secure cloud environments, inspect leaked GitHub secrets, spin up vulnerable lab apps in 10 seconds, or review DevSecOps pipelines, you need these three building blocks.

Think of it like shipping cargo:
- **Git** is the time-machine logbook that records every edit ever made to a blueprint—including mistakes people tried to delete later.
- **Docker** is a standardized shipping container that packs an app with all its dependencies so it runs identically on your laptop and in production.
- **Cloud (AWS / Azure / GCP)** is renting virtual power, storage, and networks on someone else's massive datacenter instead of buying your own hardware.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** [Linux & Windows Internals](./Linux-and-Windows-Internals.md) and [Programming & Scripting](./Programming-and-Scripting.md).
- **Tools Needed:** `git` CLI, [Docker Desktop](https://www.docker.com/products/docker-desktop/) or Docker Engine on Linux, and a free [GitHub](https://github.com/) account.

---

## Step-by-Step Learning Path

### Phase 1: Git & GitHub Workflows (Plus Secret Hygiene)

- [ ] **Master Daily Git Commands** — Clone repos (`git clone`), check changes (`git status`, `git diff`), stage and save work (`git add`, `git commit -m`), and sync (`git pull`, `git push`).
- [ ] **Understand Branches & Pull Requests** — Create feature branches (`git checkout -b` or `git switch -c`), merge changes cleanly, and understand how PR reviews act as a security gate before code ships.
- [ ] **Read Commit History Like an Investigator** — Use `git log --oneline`, `git log -p`, and `git show <commit>` to inspect past changes—and see why "deleting a password in a newer commit" does **not** remove it from `.git` history.
- [ ] **Practice `.gitignore` & Secret Hygiene** — Use `.gitignore` to keep `.env` files, SSH keys, and API tokens out of repos, and learn why exposed `.git/` folders on web servers leak entire source code trees.

**You are ready to move on when...** you can initialize a Git repo, work across two branches, inspect full commit diffs with `git log -p`, and explain why committing an API key and deleting it in the next commit still leaves it exposed.

### Phase 2: Docker Containers & Docker Compose

- [ ] **Compare VMs vs Containers** — Understand that a VM virtualizes a whole computer (its own kernel, GBs of RAM), while a **container** shares the host Linux kernel using namespaces and cgroups (starts in under 1 second, uses MBs).
- [ ] **Read a `Dockerfile`** — Understand `FROM` (base image), `RUN`, `COPY`, `ENV`, `EXPOSE`, `USER` (why running as root inside a container is risky), and `CMD`/`ENTRYPOINT`.
- [ ] **Manage Images, Containers & Volumes** — Use `docker pull`, `docker run`, `docker ps`, `docker logs`, `docker exec -it`, `docker images`, and understand persistent **volumes** vs ephemeral container filesystems.
- [ ] **Run Multi-Container Apps with Docker Compose** — Read a `docker-compose.yml` file to see how a web app, database, and internal bridge network spin up together with `docker compose up -d`.
- [ ] **Grasp Core Container Security Concepts** — Know why `--privileged`, mounting `/var/run/docker.sock`, outdated base images, and hardcoded `ENV` secrets create container breakout and supply-chain risks.

**You are ready to move on when...** you can spin up a multi-container lab app using `docker compose`, read its logs, open a shell inside a running container (`docker exec`), and tear it down cleanly.

### Phase 3: AWS, Azure & GCP Core Cloud Concepts

- [ ] **Learn the Shared Responsibility Model** — Know what the cloud provider secures (physical datacenters, hardware, hypervisor) vs what *you* secure (IAM permissions, OS patches, network security groups, encryption, public storage settings).
- [ ] **Understand Cloud IAM (Identity & Access Management)** — Learn the core objects: Users, Groups, Roles, Policies (JSON rules), Service Principals / Service Accounts, and temporary credentials—and why **root accounts** must have MFA and stay unused daily.
- [ ] **Map Core Cloud Services Across Providers** — Recognize the big three equivalents:
  - **Compute:** EC2 (AWS) · Virtual Machines (Azure) · Compute Engine (GCP)
  - **Object Storage:** S3 (AWS) · Blob Storage (Azure) · Cloud Storage (GCP)
  - **Serverless:** Lambda (AWS) · Azure Functions · Cloud Functions (GCP)
  - **Networking:** VPC + Security Groups (AWS) · VNet + NSGs (Azure) · VPC + Firewall Rules (GCP)
- [ ] **Recognize Top Cloud Misconfigurations** — Understand public S3/Blob buckets, overly permissive wildcard IAM policies (`"Action": "*"`), exposed cloud metadata endpoints (`169.254.169.254` / IMDSv1), and leaked access keys in public GitHub repos.

**You are ready to move on when...** you can read a simple AWS IAM JSON policy and explain what action on what resource it allows, and name the top 3 real-world cloud security mistakes beginners should check first.

### Phase 4: Professional — Secure Delivery From Commit to Cloud

This phase joins Git, containers, and cloud into one delivery process that you can trust.

- [ ] Protect the **main branch** with reviews, required checks, and signed commits
- [ ] Deploy with **short-lived credentials** through OIDC instead of cloud keys stored as secrets
- [ ] Write **infrastructure as code** with a budget alert, and practice both a rollback and a leaked-key response

**Portfolio Project:** Build a small web service that goes from commit to a running container: tests, image scan, SBOM, keyless deployment, and automatic rollback. Add a diagram to the README.

**You are ready to move on when...** a bad commit is stopped or rolled back without manual work, and a search of the repo and its settings finds no long-lived cloud key.

---

## How to Do It (Hands-On Practice)

### Safe Git & Docker Lab Commands
```bash
# 1. Git: Create a test repo and practice viewing commit diffs
mkdir git-lab && cd git-lab
git init
echo "APP_ENV=dev" > config.txt
git add config.txt && git commit -m "Initial safe config"
echo "DEBUG=true" >> config.txt
git log -p

# 2. Docker: Run an isolated local Nginx web server and inspect it
docker run -d --name lab-web -p 8080:80 nginx:alpine
docker ps
docker logs lab-web
docker exec -it lab-web sh -c "id && ls -la /usr/share/nginx/html"

# 3. Clean up your lab container when done
docker rm -f lab-web
```

### Mini-Project: Spin Up a 2-Tier App with `docker-compose.yml`
Create a safe local directory with a `docker-compose.yml` that connects an Nginx container to an internal Docker network, launch it with `docker compose up -d`, verify it works with `curl http://localhost:8080`, inspect its network with `docker network inspect`, and clean it up with `docker compose down`.

### TryHackMe Hands-On Rooms
- [Git Happens](https://tryhackme.com/room/githappens) — Investigating an exposed `.git` repository and reading commit history
- [Git and Crumpets](https://tryhackme.com/room/gitandcrumpets) — Git workflow and repository security challenge
- [Ultratech](https://tryhackme.com/room/ultratech1) — Understanding Docker group/container privileges in a lab environment
- [KubeCon / Kubernetes Challenge](https://tryhackme.com/room/kuberneteschalltdi2020) — Intro to container orchestration concepts when you are ready

---

## How NOT to Do It (Common Mistakes & Traps)

- **Pushing `.env` Files or Cloud Keys to Public GitHub:** Automated bots scan public GitHub commits continuously and steal exposed AWS/API keys in under 60 seconds. Always check `git status` and `git diff` before `git push`.
- **Adding Your User to the `docker` Group Without Knowing the Risk:** On Linux, access to the Docker daemon (`docker` group) is effectively equivalent to `root` access on the host machine. Treat it with care.
- **Leaving Cloud Free-Tier Resources Running Unmonitored:** If you create a test cloud account (AWS/Azure/GCP), set up a **$5 billing alarm** and MFA on day one so a forgotten VM or leaked key never generates a surprise bill.
- **Publishing Docker Images Built as `root` with Hardcoded Secrets:** Baking passwords into `Dockerfile` `ENV` or `COPY` layers leaves them readable by anyone who pulls the image (`docker history`).

---

## Free Resources & Toolkit

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Git & GitHub Skills** | Interactive Git branching and PR practice | [skills.github.com](https://skills.github.com/) |
| **Docker Official Docs (Get Started)** | Beginner-friendly container & Compose walkthroughs | [docs.docker.com/get-started](https://docs.docker.com/get-started/) |
| **Gitleaks / TruffleHog** | Scan Git repos safely for accidentally leaked secrets | [github.com/gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) |
| **Trivy** | Free vulnerability scanner for Docker images and IaC files | [trivy.dev](https://trivy.dev/) |
| **flaws.cloud & flaws2.cloud** | Free legal AWS security training scenarios in a browser | [flaws.cloud](http://flaws.cloud/) |

---

## How to Proceed Next

- **Next in Foundations:** Learn how applications store and query data in [Databases & SQL Foundations](./Databases-and-SQL-Foundations.md).
- **Defensive Path:** Harden cloud accounts, containers, and CI/CD pipelines in [Cloud & Infrastructure Hardening](../Defensive%20Security/Cloud-and-Infrastructure-Hardening.md) and [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md).
- **Offensive Path:** Learn how attackers exploit IAM misconfigurations, IMDS, and container breakouts in [Cloud & Container Offensive Security](../Offensive%20Security/Cloud-and-Container-Offensive.md).
