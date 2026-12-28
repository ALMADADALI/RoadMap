# Home Lab & Virtualization

## The big picture

You cannot learn cybersecurity by only reading—you need a safe sandbox where you can break things, inspect malware samples, misconfigure firewalls, practice Windows Active Directory attacks, and watch real defensive logs roll in without risking your personal laptop or someone else's network.

Think of virtualization like building a Hollywood movie set inside your computer. A **hypervisor** lets you run multiple separate virtual computers (**VMs**) on one physical PC or laptop. If a VM catches fire (you accidentally break Linux permissions, misconfigure a Windows Domain Controller, or detonate a lab test file), you click **Restore Snapshot** and everything returns to pristine condition in 5 seconds.

This roadmap walks you through choosing a hypervisor, wiring safe isolated networks, and building a multi-VM offensive + defensive home lab.

![A safe home lab. Three virtual machines share one isolated network inside your computer. They can reach each other but not your home network.](../images/home-lab.svg)

---

## Before you start

- **Prior Roadmaps:** [Networking & Protocols](./Networking-and-Protocols.md) and [Linux & Windows Internals](./Linux-and-Windows-Internals.md).
- **Hardware Needed:** Ideally 16 GB+ RAM (8 GB works if you run one lightweight VM at a time), 100 GB+ free SSD space, and CPU virtualization (`VT-x` / `AMD-V`) enabled in your BIOS/UEFI.
- **Software:** [VirtualBox](https://www.virtualbox.org/) (free cross-platform), [VMware Workstation Pro](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) (now free for personal use), or [Proxmox VE](https://www.proxmox.com/) (for a dedicated spare PC/server).

---

## The learning path

### Phase 1: Hypervisors, Hardware Sizing & Snapshots

- [ ] **Understand Type 1 vs Type 2 Hypervisors** — Know the difference between **Type 2** hypervisors that run as apps inside Windows/macOS/Linux (VirtualBox, VMware Workstation/Fusion, UTM on Apple Silicon) and **Type 1** bare-metal hypervisors installed directly on spare hardware (Proxmox VE, ESXi, Hyper-V).
- [ ] **Enable Hardware Virtualization** — Verify `VT-x` (Intel) or `AMD-V` is enabled in BIOS/UEFI so 64-bit VMs run smoothly instead of crawling or failing to boot.
- [ ] **Budget RAM, CPU & Disk Wisely** — Never assign all your host RAM or CPU cores to one VM (leave at least 4–8 GB for your main OS). Use dynamically allocated virtual disks (`60–80 GB` max) so you only use the disk space you actually fill.
- [ ] **Master Snapshots & Linked Clones** — Take a clean **"Baseline"** snapshot immediately after installing a fresh VM and updating it—before installing risky tools or running any tests.
- [ ] **Learn Guest Additions / VMware Tools** — Install guest drivers for proper screen scaling, shared folders (only when safe!), and clipboard integration.

**You are ready to move on when...** you have installed a hypervisor, booted your first Ubuntu or Kali Linux VM, taken a clean baseline snapshot, deliberately changed a harmless setting, and rolled back to the snapshot cleanly.

### Phase 2: Virtual Networking & Lab Isolation

- [ ] **Understand Bridged Mode (and When NOT to Use It)** — Bridged mode puts your VM directly onto your home Wi-Fi/router as if it were another laptop. **Never** run intentionally vulnerable VMs (like Metasploitable) in Bridged mode on a shared network.
- [ ] **Use NAT / NAT Network** — Let VMs reach the internet safely to download updates while remaining hidden from incoming connections on your home LAN. Note that a **NAT Network** (not plain single-VM NAT) lets multiple VMs talk to each other.
- [ ] **Use Host-Only & Internal Networks for Risky Labs** — Put vulnerable targets, Active Directory practice labs, and malware-analysis VMs on an **Internal** or **Host-Only** virtual switch with zero internet access.
- [ ] **Separate Management from Attack/Malware Traffic** — Disable shared folders and bidirectional drag-and-drop/clipboard whenever analyzing suspicious binaries so nothing jumps between the VM and your host OS.
- [ ] **Practice OpenVPN Connectivity** — Connect a dedicated Linux attack VM cleanly to external cloud labs like TryHackMe or HackTheBox without putting your personal host OS directly on the lab VPN.

**You are ready to move on when...** you can draw your virtual lab's network diagram, explain the difference between Bridged, NAT Network, and Host-Only, and verify two VMs on the same Host-Only subnet can `ping` each other while having no internet access.

### Phase 3: Building the 3-Machine Security Home Lab

- [ ] **VM 1 — Attack / Analysis Workstation** — Deploy **Kali Linux** (or Ubuntu Desktop with security tools) with `2 vCPU`, `4 GB RAM`. Use it for scanning, scripting, Wireshark, and browser proxies.
- [ ] **VM 2 — Target & Defender Server (Ubuntu Server)** — Deploy **Ubuntu Server** (`2 vCPU`, `2–4 GB RAM`) running Docker/test web apps (like OWASP Juice Shop) or a free SIEM/EDR collector (Wazuh or Splunk Free).
- [ ] **VM 3 — Windows / Active Directory Mini-Lab** — Deploy a **Windows Server Evaluation** ISO (Domain Controller) + **Windows 10/11 Enterprise Evaluation** workstation (`2 vCPU`, `4 GB RAM` each if RAM allows; or spin them up one at a time) with **Sysmon** installed to generate real Windows security events.
- [ ] **Optional Router VM (pfSense / OPNsense)** — Route traffic between your Attack subnet and Victim subnet through a virtual firewall VM to see real firewall blocks and NAT logs in action.
- [ ] **Maintain Lab Hygiene** — Keep evaluation ISO timers/snapshots organized, remove unused old VMs to save SSD space, and keep a `lab-inventory.md` note listing each VM's IP, username, and snapshot state.

**You are ready to move on when...** you can boot your Kali/Ubuntu VM and your target Ubuntu/Windows VM on an isolated internal network, run a safe test scan or curl request from VM 1 to VM 2, and see the connection appear in VM 2's logs.

### Phase 4: A Lab You Can Rebuild From Code

A professional lab is documented, repeatable, and safe to destroy.

- [ ] Build machines with **code** (Vagrant, Packer, Ansible, or Terraform) instead of clicking through installers
- [ ] Separate networks with **VLANs and a firewall** such as OPNsense, and prove that the attack network cannot reach your home devices
- [ ] Add **central logging and monitoring**, so every attack you run is also a detection exercise

**Portfolio Project:** Publish a lab-as-code repo that builds one attacker, one Windows, one Linux, and one log server. Include a network diagram, an isolation test, and hardware needs.

**You are ready to move on when...** you delete the whole lab and rebuild it from the repo, and the isolation test passes without manual changes.

---

## Practice

### Safe Lab Setup & Verification Commands
Run these inside your **Ubuntu/Kali VM** to verify isolation and connectivity before running any lab exercises:

```bash
# 1. Check your VM's assigned IP and confirm which interface connects to your Host-Only / Internal lab network
ip -br addr show

# 2. Confirm internet is unreachable if you intentionally put the VM on an isolated Internal network
ping -c 2 1.1.1.1

# 3. Verify your Attack VM can reach your Target VM on the isolated lab subnet (replace with your target VM IP)
ping -c 3 192.168.56.101

# 4. Run a lightweight local vulnerable web app inside your Ubuntu Target VM using Docker (isolated lab only!)
docker run -d --name juice-shop -p 3000:3000 bkimminich/juice-shop
```

### Mini-Project: Create a Safe "Attack -> Log" Loop
1. Put an **Ubuntu VM** and a **Kali VM** on the same VirtualBox **Host-Only** or **NAT Network**.
2. Take clean snapshots of both VMs.
3. On the Ubuntu VM, start a simple Python HTTP test server (`python3 -m http.server 8080`) and watch its terminal output.
4. From the Kali VM, send requests (`curl http://<UBUNTU-IP>:8080/`) and capture the traffic with `tcpdump` or Wireshark on the Ubuntu VM so you witness both sides of a connection firsthand.

### TryHackMe & Guided Lab Resources
Use these rooms to practice connecting VMs and exploring Windows/Linux lab environments:
- [OpenVPN](https://tryhackme.com/room/openvpn) — Connect your own Kali/Ubuntu VM safely to remote lab networks
- [Linux Fundamentals Part 1](https://tryhackme.com/room/linuxfundamentalspart1) — Practice core commands if you are setting up your first Linux VM
- [Windows Fundamentals 1](https://tryhackme.com/room/windowsfundamentals1xbx) — Understand Windows settings before building a Windows lab VM
- [Attacktive Directory](https://tryhackme.com/room/attacktivedirectory) — See how a Windows Active Directory lab behaves before building your own locally
- [OpenVAS](https://tryhackme.com/room/openvas) — Practice running vulnerability scans safely inside a controlled lab

---

## Mistakes to avoid

- **Putting Intentionally Vulnerable VMs in Bridged Mode:** Exposing DVWA, Metasploitable, or unpatched Windows evaluation VMs directly to your home or campus Wi-Fi invites trouble and can leak lab traffic onto shared networks.
- **Never Taking Snapshots:** Spending 3 hours configuring Active Directory or Wazuh, breaking one config file, and having to reinstall Windows from scratch is completely avoidable with one baseline snapshot.
- **Over-Allocating RAM:** Giving a VM 12 GB on a 16 GB laptop freezes your host OS and causes constant disk swapping. Keep VMs lean (`2–4 GB` RAM for Linux, `4 GB` for Windows).
- **Testing Real Malware on a VM With Shared Folders & Internet:** If you ever graduate to malware triage, **disconnect the virtual NIC**, disable shared folders/clipboard, and follow [Malware Analysis & Reverse Engineering](../Defensive%20Security/Malware-Analysis-and-Reverse-Engineering.md) safety rules.
- **Building a 10-VM Monster Before Learning Basics:** You do not need a $1,000 Proxmox server on day one. Two lightweight VMs—or even TryHackMe + one local Ubuntu VM—are plenty to master Foundations.

---

## Free tools

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **VirtualBox** | Free, open-source cross-platform Type 2 hypervisor | [virtualbox.org](https://www.virtualbox.org/) |
| **VMware Workstation Pro / Fusion** | Fast desktop hypervisor (free for personal use) | [vmware.com](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion) |
| **Proxmox VE** | Open-source Type 1 bare-metal hypervisor for spare PCs | [proxmox.com](https://www.proxmox.com/) |
| **Kali Linux / Ubuntu Server** | Pre-built security VM images and clean Linux targets | [kali.org](https://www.kali.org/) · [ubuntu.com](https://ubuntu.com/) |
| **Microsoft Evaluation Center** | Legal 180-day Windows Server & Enterprise lab ISOs | [microsoft.com/evalcenter](https://www.microsoft.com/en-us/evalcenter) |
| **DetectionLab / GOAD (Reference)** | Automated Windows AD lab blueprints once you are ready | [github.com/clong/DetectionLab](https://github.com/clong/DetectionLab) |

---

## What to learn next

- **Next in Foundations:** Learn how to automate tasks inside your new lab in [Programming & Scripting](./Programming-and-Scripting.md), or containerize lab apps cleanly in [Git, Docker & Cloud Basics](./Git-Docker-and-Cloud-Basics.md).
- **Defensive Path:** Turn your lab into a mini-SOC in [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md).
- **Offensive Path:** Use your Attack VM to practice [Active Directory & Windows Attacks](../Offensive%20Security/Active-Directory-and-Windows-Attacks.md) and [Privilege Escalation](../Offensive%20Security/Privilege-Escalation.md).
