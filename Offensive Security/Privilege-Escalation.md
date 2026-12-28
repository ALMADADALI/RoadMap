# Privilege Escalation Roadmap

Local privilege escalation on Linux and Windows systems—moving safely and systematically from a low-privilege shell (`www-data`, `iis apppool`, standard user) to `root` or `NT AUTHORITY\SYSTEM`.

---

## Overview (In Plain English)

Landing your first shell on a machine rarely gives you full control. Usually you land as a restricted web service account (`www-data`, `apache`, `iis apppool`) or an ordinary user who cannot read sensitive files, install services, or pivot further.

**Privilege Escalation (PrivEsc)** is the art of checking what that machine *already* lets your current account do—or accidentally leaves unlocked—so you can step up to `root` (Linux) or `SYSTEM` / `Administrator` (Windows).

It boils down to two simple questions:
1. **What does this system run automatically with high privileges?** (Cron jobs, systemd services, Windows services, scheduled tasks)
2. **What files, permissions, tokens, or passwords did an admin leave exposed?** (Sudo rules, SUID binaries, weak folder ACLs, `SeImpersonatePrivilege`, shell history, config files)

Automated scripts like `linPEAS` and `winPEAS` highlight clues fast, but understanding the underlying OS mechanics is what separates guessing from reliable escalation.

---

## Before You Start (Prerequisites)

Privilege escalation is pure operating-system knowledge. Make sure you are comfortable with OS fundamentals first:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — File permissions (`rwx`, SUID, ACLs), Linux processes/systemd, Windows Registry, services, and user tokens
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — Identifying internal-only ports (`127.0.0.1`) for local port forwarding
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Compiling small C shared libraries/wrappers (`gcc`) and writing quick Bash/PowerShell checks
- [Web Application Security](Web-Application-Security.md) — Useful when your initial low-priv shell comes from web RCE

---

## Step-by-Step Learning Path

### Phase 1: Beginner — Situational Awareness and Automated Triage

In Phase 1, you build a repeatable 5-minute manual checklist for any fresh shell before running automated enumeration scripts.

- [ ] Stabilize clunky reverse shells first (Python PTY upgrade + `stty raw -echo`) so `sudo`, `su`, `vim`, and interactive prompts actually work
- [ ] Run **Linux manual triage**: check `id`, `sudo -l`, `/etc/passwd`, `/etc/shadow` permissions, SUID/SGID files, Linux capabilities (`getcap`), running processes (`ps aux`), and internal listening ports (`ss -tulpn`)
- [ ] Run **Windows manual triage**: check `whoami /priv`, `whoami /groups`, `systeminfo`, local users/admins, non-Microsoft services, scheduled tasks (`schtasks`), and `AlwaysInstallElevated` registry keys
- [ ] Hunt for **stored credentials & secrets**: `.bash_history`, `ConsoleHost_history.txt`, web `.env`/config files, SSH keys, Windows `AutoLogon` registry keys, `cmdkey /list`, and DPAPI blobs
- [ ] Run automated enumerators (`linPEAS`, `winPEAS`, `linux-smart-enumeration`, `PowerUp`) and learn to read their color-coded output critically instead of blindly chasing false positives

**Done When:** On both a Linux and a Windows TryHackMe PrivEsc room, you can run your manual checklist from memory, spot exposed credentials or a misconfigured `sudo`/service entry without automated scripts, and interpret `linPEAS`/`winPEAS` output without getting lost.

### Phase 2: Intermediate — Service, Permission, and Token Abuse

In Phase 2, you exploit the most common real-world Linux and Windows local misconfigurations.

#### Linux Privilege Escalation
- [ ] Exploit **Sudo misconfigurations**: `NOPASSWD` rules via [GTFOBins](https://gtfobins.github.io/), `LD_PRELOAD` / `LD_LIBRARY_PATH` when `env_keep` allows it, and wildcard injection (`tar`, `rsync`, `chown`)
- [ ] Abuse **SUID / SGID & Linux Capabilities**: custom SUID binaries missing full paths (`$PATH` hijacking) and dangerous capabilities (`CAP_SETUID`, `CAP_DAC_READ_SEARCH`, `CAP_SYS_ADMIN`, `CAP_NET_RAW`)
- [ ] Exploit **Cron jobs & Systemd timers**: writable scripts executed by `root`, relative `PATH` commands inside `/etc/crontab`, and writable `.service` unit files
- [ ] Escalate via **NFS & Container Groups**: `no_root_squash` NFS mounts (compiling a SUID wrapper remotely) and local `docker` / `lxd` group memberships

#### Windows Privilege Escalation
- [ ] Exploit **Windows Service Misconfigurations**: unquoted service paths with writable parent folders, weak service ACLs (`SERVICE_CHANGE_CONFIG` / `SERVICE_ALL_ACCESS` via `accesschk`), and modifiable service binaries
- [ ] Abuse **Token Impersonation**: elevate service accounts holding `SeImpersonatePrivilege` or `SeAssignPrimaryTokenPrivilege` (IIS, MSSQL, local services) using `PrintSpoofer`, `GodPotato`, or `RoguePotato`
- [ ] Exploit **Registry & Scheduled Tasks**: writable `ImagePath` keys under `HKLM\SYSTEM\CurrentControlSet\Services`, `AlwaysInstallElevated` `.msi` packages, and writable task binaries
- [ ] Understand **UAC Bypass concepts**: auto-elevating binaries (`fodhelper.exe`, `eventvwr.exe`) and `HKCU\Software\Classes` registry hijacks when logged in as a split-token local administrator

**Done When:** You can complete both `Linux PrivEsc Arena` and `Windows PrivEsc Arena` end-to-end, explaining why each vector works and how an administrator would fix the permission.

### Phase 3: Advanced — Hijacking, Kernel Exploits, and Living-off-the-Land

In Phase 3, you go beyond obvious misconfigurations into dynamic library resolution, kernel CVEs, and stealthier Windows escalation paths.

- [ ] Exploit **PATH & Shared Library Hijacking (Linux)**: hijack `RPATH`/`RUNPATH`, missing `.so` libraries loaded by privileged binaries (`ldd`, `strace`), and Python modules via `PYTHONPATH` or writable `site-packages`
- [ ] Perform **DLL Search Order Hijacking (Windows)**: use [Process Monitor](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon) (`procmon`) in a lab VM to spot `NAME NOT FOUND` DLL lookups in privileged processes running from writable folders
- [ ] Evaluate **Kernel & Subsystem Exploits safely**: match OS/kernel versions against known local CVEs (`DirtyPipe`, `DirtyCow`, `PwnKit / CVE-2021-4034`, `Baron Samedit / CVE-2021-3156`, `OverlayFS`, Windows `AFD.sys`) using `linux-exploit-suggester` / `kernelpop`—only as a **last resort**
- [ ] Understand **Named Pipes, COM Hijacking, and AD-Integrated Local Escalation**: intercepting privileged named pipes, `HKCU` CLSID COM hijacking, and using local `SYSTEM` / machine DPAPI secrets to pivot into Active Directory

**Done When:** You can trace a missing `.so` or DLL in a lab binary using `strace` or `procmon`, compile a safe proof-of-concept payload, and identify when a kernel exploit is safe vs. likely to crash the host.

### Phase 4: Professional — Finding New Paths and Fixing Root Causes

Tools find known problems. Professionals find the custom script or service that no tool knows about.

- [ ] Audit **custom software** by hand: installers, updaters, scheduled jobs, backup agents, and their file permissions
- [ ] Check **macOS, containers, and managed cloud hosts**, where the usual Linux and Windows checklists miss important paths
- [ ] Write **root-cause fixes**, such as a build template or Group Policy change, instead of a fix for one machine

**Portfolio Project:** Build two lab VMs (Linux and Windows) with five planted weaknesses each. Publish the setup scripts, an audit guide, and a hardening script that fixes them all.

**Done When:** Your hardening script closes all ten paths, normal services still work, and a second run changes nothing.

---

## How to Do It (Hands-On Methodology & Practice)

Follow this disciplined triage order whenever you land a shell on an authorized lab machine:

1. **Know who you are and where you are:** Check user, groups, privileges (`whoami /priv` or `id`), OS/kernel version, and internal listening ports (`ss -tulpn` / `netstat -ano`).
2. **Check quick wins before transferring binaries:** Check `sudo -l`, cron jobs, config files, and Windows services/registry first—many boxes fall in 2 minutes without uploading `linPEAS`.
3. **Transfer and run automated enumeration cleanly:** Serve `linpeas.sh` or `winPEASx64.exe` from `/tmp` or a local lab directory, pipe output to a file, and inspect high-confidence findings line by line.
4. **Keep kernel exploits as your last resort:** Kernel bugs can panic/BSOD a server and take down services; exhaust configuration, credential, and service paths first.

### Practical Command Playbook

```bash
# --- LINUX QUICK TRIAGE ---
id; uname -a; cat /etc/os-release
sudo -l
find / -perm -4000 -type f 2>/dev/null
getcap -r / 2>/dev/null
cat /etc/crontab; ls -la /etc/cron*
ss -tulpn

# Compile a Linux LD_PRELOAD shared library (when env_keep+=LD_PRELOAD is allowed)
gcc -fPIC -shared -o /tmp/preload.so preload.c -nostartfiles
sudo LD_PRELOAD=/tmp/preload.so <allowed_binary>
```

```powershell
# --- WINDOWS QUICK TRIAGE ---
whoami /all
systeminfo | findstr /B /C:"OS Name" /C:"OS Version" /C:"System Type"
wmic service get name,displayname,pathname,startmode | findstr /i "auto" | findstr /i /v "c:\windows\\"
reg query HKLM\SOFTWARE\Policies\Microsoft\Windows\Installer /v AlwaysInstallElevated

# Inspect service ACLs with Sysinternals accesschk
accesschk.exe /accepteula -uwcqv "Authenticated Users" *
sc qc <VulnerableService>

# Token impersonation when SeImpersonatePrivilege is enabled (lab use)
PrintSpoofer64.exe -i -c cmd
GodPotato-NET4.exe -cmd "cmd /c whoami"
```

### Mapped TryHackMe Labs

#### TryHackMe Linux Privilege Escalation Rooms
- [Linux PrivEsc (linprivesc)](https://tryhackme.com/room/linprivesc)
- [Linux PrivEsc (linuxprivesc)](https://tryhackme.com/room/linuxprivesc)
- [Linux PrivEsc Arena](https://tryhackme.com/room/linuxprivescarena)
- [Linux Agency](https://tryhackme.com/room/linuxagency)
- [Linux Strength Training](https://tryhackme.com/room/linuxstrengthtraining)
- [OverlayFS](https://tryhackme.com/room/overlayfs)
- [Sudo Security Bypass](https://tryhackme.com/room/sudovulnsbypass)
- [Sudo Buffer Overflow](https://tryhackme.com/room/sudovulnsbof)
- [Baron Samedit (CVE-2021-3156)](https://tryhackme.com/room/sudovulnssamedit)
- [PwnKit (Polkit)](https://tryhackme.com/room/polkit)
- [Linux Function Hooking](https://tryhackme.com/room/linuxfunctionhooking)

#### TryHackMe Windows Privilege Escalation Rooms
- [Windows 10 PrivEsc](https://tryhackme.com/room/windows10privesc)
- [Windows PrivEsc Arena](https://tryhackme.com/room/windowsprivescarena)
- [DLL Hijacking](https://tryhackme.com/room/dllhijacking)
- [Ice](https://tryhackme.com/room/ice) & [Blaster](https://tryhackme.com/room/blaster)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **Only run escalation techniques on authorized lab or contracted systems:** Escalating privileges on any machine without explicit permission is illegal—and even inside an authorized pentest, verify whether privilege escalation or kernel exploits are in scope.
- **Don't jump straight to kernel exploits before checking configs:** Running random unverified kernel exploits compiled from GitHub can crash production servers (BSOD / kernel panic) or introduce backdoors onto a client host.
- **Don't run `linPEAS` / `winPEAS` and stop thinking:** Beginners often paste the output, miss a custom script in `/opt`, or chase 20 yellow lines while missing a readable database password in `/var/www/html/config.php`.
- **Don't overwrite critical system binaries or services without backups:** Modifying `/etc/passwd`, `systemd` units, or Windows service binaries carelessly can break login or networking permanently on a test box. Always verify permissions and restore changes after proving impact.
- **Don't forget internal-only ports (`127.0.0.1`):** An internal service running as `root` on `127.0.0.1:8080` is often the exact PrivEsc path—always check `ss -tulpn` or `netstat -ano`.

---

## Free Tools & Resources

- **Automated Enumeration:** [PEASS-ng (linPEAS/winPEAS)](https://github.com/carlospolop/PEASS-ng), [LinEnum](https://github.com/rebootuser/LinEnum), [linux-smart-enumeration](https://github.com/diego-treitos/linux-smart-enumeration), [BeRoot](https://github.com/AlessandroZ/BeRoot), [linuxprivchecker](https://github.com/sleventyeleven/linuxprivchecker)
- **GTFOBins & LOLBAS:** [GTFOBins](https://gtfobins.github.io/), [LOLBAS](https://lolbas-project.github.io/)
- **Linux Kernel & Post-Exploit:** [kernelpop](https://github.com/spencerdodd/kernelpop), [linux-kernel-exploits](https://github.com/SecWiki/linux-kernel-exploits), [mimipenguin](https://github.com/huntergregal/mimipenguin)
- **Windows Analysis & Token Tools:** [Process Monitor](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon), [Process Explorer](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer), [Sysinternals AccessChk](https://learn.microsoft.com/en-us/sysinternals/downloads/accesschk), [PrintSpoofer](https://github.com/itm4n/PrintSpoofer), [GodPotato](https://github.com/BeichenDream/GodPotato), [FuzzySecurity PrivEsc Guide](https://www.fuzzysecurity.com/tutorials/16.html)
- **Cheat Sheets:** [Basic Linux Privilege Escalation](https://blog.g0tmi1k.com/2011/08/basic-linux-privilege-escalation/), [Windows Privilege Escalation Fundamentals](https://www.fuzzysecurity.com/tutorials/16.html)

---

## How to Proceed Next

- **Pivot Across Enterprise Networks:** Move into [Active Directory and Windows Attacks](Active-Directory-and-Windows-Attacks.md) or [Network Pentesting and Pivoting](Network-Pentesting-and-Pivoting.md) once you hold local `SYSTEM` or `root`.
- **Break Out of Containers:** Learn how host escalation differs inside Docker/Kubernetes in [Cloud and Container Offensive Security](Cloud-and-Container-Offensive.md).
- **Write Custom Binary Exploits:** Explore [Exploit Development and Binary Exploitation](Exploit-Dev-and-Binary-Exploitation.md) if a SUID or service binary has memory corruption bugs.
- **Cross-Links:** [Offensive Security Index](README.md) · [HackTheBox Roadmap](HackTheBox-Roadmap.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [Android Hacking Guide](../Android%20Hacking/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
