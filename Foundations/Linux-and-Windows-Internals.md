# Linux & Windows Internals

## Overview (In Plain English)

Every cyberattack and every security alert happens inside an operating system. When an attacker runs a script, steals credentials, or hides a backdoor—and when a defender checks logs or kills a rogue process—they are interacting with Linux or Windows internals.

Think of an operating system like a busy airport. The **kernel** is air traffic control (it manages hardware, memory, and who gets to run). **Processes** are planes in the air, **permissions and access tokens** are security badges deciding who can enter the cockpit, the **filesystem and Windows Registry** are the airport's filing cabinets and rulebooks, and **logs** are the security camera footage.

This roadmap teaches you how to navigate both Linux and Windows from the command line, understand what runs under the hood, and spot when something looks out of place.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** [Security Fundamentals & Career](./Security-Fundamentals-and-Career.md) and [Networking & Protocols](./Networking-and-Protocols.md).
- **Tools Needed:** A Linux terminal (Ubuntu, Kali, or WSL2), a Windows PC or VM with PowerShell, and free [Sysinternals Suite](https://learn.microsoft.com/en-us/sysinternals/) utilities.

---

## Step-by-Step Learning Path

### Phase 1: Linux Command Line, Filesystem & Permissions

- [ ] **Navigate the Linux Filesystem (FHS)** — Know what lives in `/bin` & `/sbin` (binaries), `/etc` (configs), `/var/log` (logs), `/tmp` & `/dev/shm` (temporary/shared memory often abused by attackers), `/proc` (live kernel/process info), `/home`, and `/root`.
- [ ] **Manage Users, Groups & Permissions** — Read `/etc/passwd`, `/etc/shadow`, and `/etc/group`. Understand `rwx` octal modes (`755`, `644`, `600`), ownership (`chown`/`chgrp`), and special bits: **SUID** (`4xxx`), **SGID** (`2xxx`), and **Sticky Bit** (`1xxx`).
- [ ] **Check Linux Capabilities & ACLs** — Inspect fine-grained privileges using `getcap` (so a binary does not need full `root`) and extended permissions with `getfacl`.
- [ ] **Master Streams, Pipes & Text Filters** — Combine `stdin`, `stdout`, `stderr` (`2>/dev/null`) with `grep`, `awk`, `sed`, `cut`, `sort`, `uniq`, `jq`, `find`, and `xargs` to slice huge logs quickly.
- [ ] **Handle Packages & File Transfers** — Install tools cleanly with `apt` or `dnf`, and move files securely over the network using `ssh`, `scp`, `rsync`, and `curl`.

**You are ready to move on when...** you can locate any file modified in the last 24 hours, explain why `chmod 777` is dangerous, and extract unique IP addresses from a text log in one piped command.

### Phase 2: Linux Processes, Systemd & Kernel Visibility

- [ ] **Inspect Live Processes via `/proc`** — Understand `PID` (Process ID), `PPID` (Parent PID), `fork()`/`execve()`, signals (`SIGTERM` vs `SIGKILL`), and how `/proc/<pid>/cmdline`, `/proc/<pid>/exe`, and `/proc/<pid>/fd` expose what a program is really doing.
- [ ] **Manage Services with `systemd` & `cron`** — Read unit files in `/etc/systemd/system/`, control services with `systemctl`, and inspect scheduled tasks (`crontab -l`, `/etc/cron*`, systemd timers).
- [ ] **Read Linux Authentication & Audit Logs** — Understand PAM (`/etc/pam.d/`), `sudo -l` / `/etc/sudoers`, `/var/log/auth.log` (or `/var/log/secure`), `journalctl`, and `auditd` (`ausearch`, `aureport`).
- [ ] **Grasp Containers & Kernel Isolation Basics** — Know at a high level how Linux **namespaces** (`pid`, `net`, `mnt`), **cgroups**, kernel modules (`lsmod`), and **AppArmor / SELinux** isolate applications.

**You are ready to move on when...** you can check what process owns an open listening port, read its service unit file, and inspect recent SSH login attempts in `journalctl` or `/var/log/auth.log`.

### Phase 3: Windows Architecture, Registry, Services & AD Basics

- [ ] **Understand Kernel vs User Mode & Core Processes** — Know what `ntoskrnl.exe` does and recognize normal Windows system processes (`smss.exe`, `csrss.exe`, `wininit.exe`, `services.exe`, `lsass.exe`, `svchost.exe`)—including their normal parent processes and paths (`C:\Windows\System32\`).
- [ ] **Learn Tokens, Privileges & Integrity Levels** — Understand SIDs, UAC Integrity Levels (Untrusted -> Low -> Medium -> High -> System), and high-impact privileges like `SeDebugPrivilege`.
- [ ] **Navigate the Windows Registry** — Understand the main hives (`HKLM`, `HKCU`, `HKCR`, `HKU`, `HKCC`), backing files (`SAM`, `SECURITY`, `SOFTWARE`, `SYSTEM`, `NTUSER.DAT`), and common autostart locations (`Run`/`RunOnce`, Services, Winlogon).
- [ ] **Audit Services, Scheduled Tasks & WMI** — Inspect background services (`sc.exe`, `Get-Service`), scheduled tasks (`schtasks`), and WMI subscriptions.
- [ ] **Use PowerShell Object Pipelines** — Query live state with `Get-Process`, `Get-Service`, `Get-CimInstance`, `Get-NetTCPConnection`, and `Get-WinEvent` instead of clicking through ten GUI windows.
- [ ] **Learn Active Directory (AD) Basics** — Understand what a Domain Controller, Domain, Forest, Organizational Unit (OU), Group Policy Object (GPO), `SYSVOL`, and `NTDS.dit` are, and how domain accounts differ from local SAM accounts.

**You are ready to move on when...** you can use PowerShell to list running processes with their parent PID and command line, query Security Event IDs `4624`/`4625` (logons), and explain what `lsass.exe` and the Registry `Run` key do.

### Phase 4: Professional — Hardening and Troubleshooting Under Pressure

Senior people understand why a system behaves as it does, even when no guide exists.

- [ ] Trace a problem to its cause with **`strace`, `perf`, eBPF tools, Process Monitor, and WinDbg**
- [ ] Study the **security boundary** features: namespaces, seccomp, SELinux or AppArmor, Windows integrity levels, and virtualization-based security
- [ ] Apply a **CIS Benchmark with automation**, and document each setting you skip and the reason

**Portfolio Project:** Write an Ansible or PowerShell DSC baseline for one Linux and one Windows system. Publish the before and after scan results and a list of approved exceptions.

**You are ready to move on when...** your baseline runs twice without unexpected changes, the score improves, and you can explain any five settings without notes.

---

## How to Do It (Hands-On Practice)

### Safe Linux Investigation Commands
```bash
# Find files modified in /var/log in the last 24 hours
find /var/log -type f -mtime -1 2>/dev/null

# Find SUID binaries and files with Linux capabilities (audit permissions)
find / -perm -4000 -type f 2>/dev/null
getcap -r / 2>/dev/null

# View process tree, open network sockets by process, and recent SSH service logs
ps auxf
lsof -i -P -n
journalctl -u ssh --since "2 hours ago" 2>/dev/null || tail -n 30 /var/log/auth.log
```

### Safe Windows Investigation Commands (PowerShell)
```powershell
# List running processes with Process ID, Parent Process ID, and exact command line
Get-CimInstance Win32_Process | Select-Object ProcessId, ParentProcessId, Name, CommandLine

# View established TCP connections and map them to owning process IDs
Get-NetTCPConnection -State Established | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess

# View the 15 most recent successful (4624) and failed (4625) Windows logon events (requires Admin)
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625} -MaxEvents 15
```

### Mini-Project: Compare "Normal" vs "Weird" on Your Own Machine
1. On **Windows**, download **Sysinternals Process Explorer** and **Autoruns**, run them as a standard user (read-only inspection), and notice which processes run under `services.exe` vs `explorer.exe`.
2. On **Linux**, create a scratch test file in `/tmp/labtest.txt`, inspect its default permissions (`ls -l`), change them to `600`, and verify another user cannot read it.

### TryHackMe Hands-On Rooms

1. **Linux Foundations & CLI**
   - [Linux Fundamentals Part 1](https://tryhackme.com/room/linuxfundamentalspart1)
   - [Linux Fundamentals Part 2](https://tryhackme.com/room/linuxfundamentalspart2)
   - [Linux Fundamentals Part 3](https://tryhackme.com/room/linuxfundamentalspart3)
   - [Linux Modules](https://tryhackme.com/room/linuxmodules) · [Learn Linux (linux2)](https://tryhackme.com/room/linux2)
   - [Linux Strength Training](https://tryhackme.com/room/linuxstrengthtraining) · [The find command](https://tryhackme.com/room/thefindcommand)
   - [tmux](https://tryhackme.com/room/rptmux) · [tmux remux](https://tryhackme.com/room/tmuxremux) · [Toolbox: Vim](https://tryhackme.com/room/toolboxvim)
2. **Windows Fundamentals & Host Investigation**
   - [Windows Fundamentals 1](https://tryhackme.com/room/windowsfundamentals1xbx) — Desktop, NTFS, UAC, Control Panel
   - [Windows Fundamentals 2](https://tryhackme.com/room/windowsfundamentals2x0x) — System Configuration, Event Viewer, Task Manager, Registry
   - [Windows Fundamentals 3](https://tryhackme.com/room/windowsfundamentals3xzx) — Windows Update, Defender, Firewall, BitLocker
   - [Investigating Windows](https://tryhackme.com/room/investigatingwindows) · [Investigating Windows 2.0](https://tryhackme.com/room/investigatingwindows2) · [Investigating Windows 3.x](https://tryhackme.com/room/investigatingwindows3)
   - [OpenVPN](https://tryhackme.com/room/openvpn) — Connecting local Linux VMs to lab networks

---

## How NOT to Do It (Common Mistakes & Traps)

- **Running Everything as `root` or Administrator:** Using `sudo su` or an Admin shell for daily tasks hides permission errors and lets accidental `rm -rf` or typos wreck your system.
- **Fixing Permission Errors with `chmod 777`:** Making files world-writable is a classic beginner shortcut that turns simple configs into instant security vulnerabilities.
- **Editing the Windows Registry Blindly:** Deleting or modifying keys under `HKLM\SYSTEM` without backing up or snapshotting a VM first can leave Windows unable to boot.
- **Ignoring Windows Internals Because "Security Uses Linux":** Most corporate companies run Windows workstations and Active Directory. Knowing Linux alone cuts you off from half of real-world SOC, DFIR, and Red Team jobs.
- **Forgetting to Learn Normal Baselines:** You cannot spot a fake `svchost.exe` running from `C:\Users\Public\` if you have never looked at where the real `svchost.exe` lives and what its normal parent (`services.exe`) is.

---

## Free Resources & Toolkit

| Tool / Resource | Platform | Purpose |
| :--- | :--- | :--- |
| **tmux / vim** | Linux | Terminal multiplexing and fast headless file editing |
| **Sysinternals Suite** | Windows | `Process Explorer`, `Procmon`, `Autoruns`, `TCPView`, `Strings` ([learn.microsoft.com/sysinternals](https://learn.microsoft.com/en-us/sysinternals/)) |
| **PowerShell 7 / Windows Terminal** | Windows | Scripting, WMI/CIM queries, Event Log parsing |
| **auditd / journalctl** | Linux | System-call auditing and service log forensics |
| **OverTheWire: Bandit** | Linux | Free SSH wargame that builds real CLI muscle memory ([overthewire.org](https://overthewire.org/wargames/bandit/)) |

---

## How to Proceed Next

- **Next in Foundations:** Build your own isolated playground in [Home Lab & Virtualization](./Home-Lab-and-Virtualization.md).
- **Defensive Path:** Apply host investigation skills in [Incident Response & DFIR](../Defensive%20Security/Incident-Response-and-DFIR.md) or [SOC Operations & SIEM](../Defensive%20Security/SOC-Operations-and-SIEM.md).
- **Offensive Path:** Connect OS permissions directly to [Privilege Escalation](../Offensive%20Security/Privilege-Escalation.md) and [Active Directory & Windows Attacks](../Offensive%20Security/Active-Directory-and-Windows-Attacks.md).
