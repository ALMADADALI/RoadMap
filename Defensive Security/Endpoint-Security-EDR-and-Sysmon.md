# Endpoint Security, EDR & Sysmon

## Overview (In Plain English)

Firewalls watch the front gate of a network, but once an attacker runs a script or opens a malicious document on a laptop, network logs alone look blurry—especially when traffic is encrypted with HTTPS. **Endpoint Security** puts eyes directly inside every workstation and server so defenders can see every program launched, every file written, every network socket opened, and every suspicious memory injection.

In plain terms:
- **Traditional Antivirus (AV)** is like a bouncer holding a photo book of known criminals—if an attacker wears a new disguise (recompiles malware or uses built-in Windows tools like PowerShell), AV misses them.
- **EDR (Endpoint Detection & Response)** is like security cameras inside every room recording behavior: *who opened the door, which tool they picked up, what they tried to copy, and a remote kill switch to lock that room instantly.*
- **Sysmon (System Monitor)** and **Linux `auditd`** are free, super-detailed flight recorders built for telemetry—showing defenders almost everything EDR sees, ready to stream straight into a SIEM.

This roadmap explains how EDR sensors actually work under the hood, how to deploy modular **Sysmon** configs and **Windows Event Forwarding (WEF)**, how to configure **Linux `auditd`**, and how to hunt and triage endpoints at scale using **Wazuh** and **Velociraptor**.

---

## Before You Start (Prerequisites)

Make sure you are comfortable with OS internals, event logs, and SIEM basics:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Processes, parent/child trees, Windows Registry, services, and Linux syscalls
- [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) — How log forwarders ship events into Splunk, Elastic, or Wazuh
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — TCP/UDP connections and DNS queries (so Sysmon Event IDs 3 and 22 make immediate sense)

---

## Step-by-Step Learning Path

Build your endpoint visibility layer by layer so you get rich signals without drowning your SIEM in noise.

### Phase 1: How EDR Telemetry Works & Core Windows/Linux Signals

Understand what endpoints actually generate and how modern EDR sensors catch stealthy attackers.

- [ ] Learn the four main mechanisms EDRs use to see and stop threats:
  1. **Kernel Callbacks & Minifilters** (Windows `PsSetCreateProcessNotifyRoutine`, `ObRegisterCallbacks`, filesystem minifilters; Linux **eBPF** / LSM hooks)
  2. **ETW (Event Tracing for Windows)** — built-in OS telemetry streams (`Microsoft-Windows-Threat-Intelligence` for memory allocation/injection, PowerShell, .NET assembly loads)
  3. **User-mode API Hooking** (monitoring sensitive `ntdll.dll` APIs like `NtAllocateVirtualMemory`, `NtWriteVirtualMemory`, `NtCreateThreadEx`—and why attackers try to unhook them)
  4. **AMSI (Antimalware Scan Interface)** — inspects scripts (`PowerShell`, `VBScript`, `.NET` in memory) right before execution even if obfuscated on disk
- [ ] Memorize the **Must-Have Windows Event IDs** beyond basic logs:
  - Security: `4688` (with command-line auditing enabled!), `4624`/`4625`, `4672`, `4698`
  - PowerShell Operational: `4104` (Script Block Logging — captures decoded scripts in memory!)
  - System: `7045` (new service installed)
- [ ] Understand why raw Windows Security logs alone miss DLL loads, DNS queries per process, and `LSASS` memory access—and why **Sysmon** fills that exact gap

**Done When:** You can explain the difference between signature AV, kernel callbacks, ETW, and AMSI, and verify that Command Line Process Auditing (`4688`) and PowerShell Script Block Logging (`4104`) are enabled on a lab Windows VM.

### Phase 2: Deploying Sysmon, WEF & Linux `auditd` Safely

Turn free OS capabilities into clean, noise-filtered telemetry across Windows and Linux fleets.

- [ ] Install **Sysmon** in your Windows lab using a community modular config (**Olaf Hartong's `sysmon-modular`** or **SwiftOnSecurity**) — never run Sysmon with an empty/all-inclusive config in production
- [ ] Master the critical **Sysmon Event IDs**:
  - `1`: Process Creation (includes `ParentImage`, `CommandLine`, `Hashes`, `User`)
  - `3`: Network Connection (`Image`, `DestinationIp`, `DestinationPort`)
  - `7`: Image/DLL Loaded (catches DLL sideloading & unsigned CLR loads)
  - `8` & `10`: `CreateRemoteThread` & `ProcessAccess` (catches process injection & `lsass.exe` credential dumping)
  - `11`: FileCreate (catches drops in `Startup`, `Temp`, `Downloads`)
  - `12 / 13 / 14`: Registry persistence modifications
  - `22`: DNS Query (ties every DNS lookup directly to the exact `.exe` that made it!)
  - `25`: Process Tampering (catches process hollowing / herpaderping)
- [ ] Configure **Windows Event Forwarding (WEF)** (native agentless push/pull subscriptions via WinRM) or **Winlogbeat / Wazuh Agent** to ship Sysmon + Security + PowerShell logs centrally
- [ ] Deploy **Linux `auditd`** rules (e.g., **Neo23x0 `auditd` rules** / **Florian Roth**) to monitor `execve`, `/etc/passwd`/`shadow`, `sudoers`, `cron`, SSH keys, and `ptrace` / kernel module loads (`init_module`)

**Done When:** You have Sysmon running with a tuned modular XML config on Windows and `auditd` running on Ubuntu, and can search for a test PowerShell download or `curl` execution by parent process and command line.

### Phase 3: Open-Source XDR & Fleet Triage (Wazuh & Velociraptor)

Move from passive logging to active fleet-wide triage, live hunting, and host isolation.

- [ ] Deploy **Wazuh** (Manager + Agent + Dashboard) to collect Sysmon, `auditd`, File Integrity Monitoring (FIM), and CIS hardening checks in one console
- [ ] Tune noisy endpoint rules (e.g., suppress repetitive trusted updater traffic by **signed binary + exact path + parent**, never by filename alone)
- [ ] Deploy **Velociraptor** to run live **VQL (Velociraptor Query Language)** hunts across multiple endpoints without waiting for logs to hit a SIEM:
  - Hunt for rogue scheduled tasks, WMI persistence, or unsigned binaries running from `C:\Users\Public`
  - Collect triage artifacts (`$MFT`, Registry hives, Prefetch, `evtx`) remotely in minutes
  - Practice **Host Quarantine / Isolation** cleanly (and test un-quarantining!)

**Done When:** You can use Wazuh to alert on a simulated suspicious process tree AND use Velociraptor to query running processes or collect an artifact from a lab endpoint remotely.

### Phase 4: Professional — EDR Engineering and Coverage Testing

Buying an EDR is easy. Knowing what it misses is the professional skill.

- [ ] Build a **telemetry map** that shows, for each ATT&CK technique you care about, which sensor sees it and which event proves it
- [ ] Monitor **sensor health**: missing agents, tampering, old versions, and devices that stopped sending data
- [ ] Plan **response at scale**: staged isolation, protected systems that need approval, and a tested way back if a rule isolates too many machines

**Portfolio Project:** Run ten Atomic Red Team tests in your lab against Sysmon plus Wazuh or another free sensor. Publish a table of logged, alerted, and missed results, then close three gaps.

**Done When:** You can show before and after coverage for your ten tests, and explain why each remaining gap is acceptable or what it would cost to close.

---

## How to Do It (Hands-On Practice)

### 1. Deploy Sysmon with a Tuned Modular Config (Windows Lab Admin PowerShell)

```powershell
# Download Sysinternals Sysmon and Olaf Hartong's sysmon-modular config (verify hashes/signatures in real deployments)
Invoke-WebRequest -Uri "https://download.sysinternals.com/files/Sysmon.zip" -OutFile "Sysmon.zip"
Expand-Archive -Path "Sysmon.zip" -DestinationPath "C:\Tools\Sysmon" -Force

Invoke-WebRequest -Uri "https://raw.githubusercontent.com/olafhartong/sysmon-modular/master/sysmonconfig.xml" -OutFile "C:\Tools\Sysmon\sysmonconfig.xml"

# Install Sysmon64 with the modular config
C:\Tools\Sysmon\Sysmon64.exe -accepteula -i C:\Tools\Sysmon\sysmonconfig.xml

# Verify Sysmon is running and logging events
Get-WinEvent -LogName "Microsoft-Windows-Sysmon/Operational" -MaxEvents 5 |
  Format-List TimeCreated, Id, Message
```

### 2. Essential Linux `auditd` Rules (`/etc/audit/rules.d/hardening.rules`)

```text
# Log every 64-bit and 32-bit process execution (execve)
-a always,exit -F arch=b64 -S execve -k exec_log
-a always,exit -F arch=b32 -S execve -k exec_log

# Watch identity & privilege files for writes/attribute changes
-w /etc/passwd -p wa -k identity_changes
-w /etc/shadow -p wa -k identity_changes
-w /etc/sudoers -p wa -k priv_escalation
-w /etc/sudoers.d/ -p wa -k priv_escalation

# Watch SSH authorized_keys & persistence directories
-w /root/.ssh -p wa -k ssh_keys
-w /etc/cron.d/ -p wa -k cron_persistence
-w /etc/systemd/system/ -p wa -k systemd_persistence
```

Apply and test cleanly on Ubuntu/Debian:
```bash
sudo augenrules --load
sudo ausearch -k exec_log -ts recent | head -n 30
```

### 3. Quick Velociraptor VQL Hunt Example

```sql
-- Find running processes whose binary lives in suspicious user-writable folders
SELECT Pid, Name, CommandLine, Exe
FROM pslist()
WHERE Exe =~ "(?i)(C:\\\\Users\\\\Public|\\\\AppData\\\\Local\\\\Temp|\\\\ProgramData)"
```

### 4. Hands-On Labs (TryHackMe)

- [Investigating Windows](https://tryhackme.com/room/investigatingwindows) — Hunt accounts, scheduled tasks, and processes on a compromised Windows host
- [Investigating Windows 2.0](https://tryhackme.com/room/investigatingwindows2) & [Investigating Windows 3.x](https://tryhackme.com/room/investigatingwindows3) — Deeper Windows & Sysmon artifact triage
- [Linux Server Forensics](https://tryhackme.com/room/linuxserverforensics) — Inspect logs, persistence, and attacker commands on Linux
- [BP: Splunk](https://tryhackme.com/room/bpsplunk) — Querying Sysmon & Windows Event logs inside a SIEM

---

## How NOT to Do It (Mistakes & Traps)

- **Installing Sysmon without a filtered config**: Unfiltered Sysmon logs every file write, thread, and DNS lookup from browsers and Windows Updates, generating gigabytes per endpoint daily and blowing up SIEM storage budgets.
- **Blanket-allowlisting `powershell.exe` or `C:\Temp\` in EDR**: Attackers immediately abuse whatever path or binary you exclude. Always scope exclusions narrowly by **SHA-256 hash + valid publisher signature + exact path + parent process**.
- **Deploying EDR in "Block Mode" before baselining**: Turning on aggressive behavioral blocking across production servers on Day 1 can kill legitimate backup agents, deployment scripts, or ERP software. Run in **Detect/Audit mode** first, tune false positives, then enable Prevention.
- **Forgetting Linux servers and macOS laptops**: Attackers target Linux build servers, hypervisors, and developer Macs specifically because teams put EDR on Windows laptops and leave Linux bare.
- **Relying on `4688` without turning on command-line logging**: By default, Windows Event `4688` only records that `powershell.exe` ran—not *what* it ran. Always enable `Include command line in process creation events` via GPO.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Sysmon (Sysinternals)** | Rich kernel-level Windows endpoint telemetry | [learn.microsoft.com/sysinternals/downloads/sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) |
| **sysmon-modular (Olaf Hartong)** | Modular, MITRE ATT&CK-mapped Sysmon configuration | [github.com/olafhartong/sysmon-modular](https://github.com/olafhartong/sysmon-modular) |
| **Wazuh** | Open-source SIEM & XDR agent for Windows/Linux/macOS | [wazuh.com](https://wazuh.com/) |
| **Velociraptor** | Open-source DFIR & live endpoint hunting/triage platform | [docs.velociraptor.app](https://docs.velociraptor.app/) |
| **Neo23x0 `auditd` Config** | Production-tested Linux `auditd` rule set | [github.com/Neo23x0/auditd](https://github.com/Neo23x0/auditd) |
| **Osquery** | Query Linux/Windows/macOS OS state using simple SQL | [osquery.io](https://osquery.io/) |

---

## How to Proceed Next

- Turn endpoint telemetry into custom detection rules in [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md)
- Investigate deeper artifacts left on disk and RAM in [Digital Forensics: Memory & Disk](./Digital-Forensics-Memory-and-Disk.md)
- Study how attackers attempt to bypass EDR hooks and AMSI in [Red Teaming & Evasion](../Offensive%20Security/Red-Teaming-and-Evasion.md)
