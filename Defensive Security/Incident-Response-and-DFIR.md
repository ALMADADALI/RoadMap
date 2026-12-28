# Incident Response & DFIR

When prevention fails, Digital Forensics and Incident Response (DFIR) answers four urgent questions: **how did they get in, what did they touch, are they still here, and how do we kick them out without destroying evidence or breaking the business?** This playbook covers the PICERL response lifecycle, Windows/Linux host artifacts, Volatility 3 memory forensics, super-timelines, and ransomware containment.

---

## The big picture

If a SIEM alert is a smoke detector going off, **Incident Response (IR)** is the fire crew arriving on scene, and **Digital Forensics (DF)** is the investigator figuring out where the fire started and whether arson is still smoldering in the walls.

In real life, attackers don't leave a neat confession file. They clear logs, run tools only in memory (RAM), or hide inside legitimate Windows services. DFIR teaches you how operating systems accidentally keep footprints anyway—every launched program leaves a Prefetch trace, every USB stick writes to the Registry, every deleted file leaves metadata in `$MFT`, and every hidden payload still sits unencrypted in RAM while the machine is powered on.

Your job as a responder is to **preserve fragile evidence first**, reconstruct the true timeline in UTC, contain the attacker cleanly, and verify the environment is actually clean before turning business systems back on.

![The six steps of incident response in a loop: prepare, identify, contain, eradicate, recover, and learn. Lessons go back into preparation.](../images/incident-response-cycle.svg)

---

## Before you start

Build these fundamentals before digging into memory dumps and forensic artifacts:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Understand processes, DLLs, the Windows Registry, NTFS, systemd/cron, and `/proc`.
- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — Read sockets, SMB shares, RDP sessions, and DNS behavior accurately.
- [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) — Know how initial alerts are triaged and which logs exist centrally before touching an endpoint.
- [Programming & Scripting](../Foundations/Programming-and-Scripting.md) — Parse CSV timelines and automate artifact extraction cleanly.

---

## The learning path

Follow these four phases from disciplined evidence handling, through OS artifact recovery, to memory forensics and full-scale ransomware containment.

---

### Phase 1: PICERL IR Lifecycle & Evidence Handling

In plain English, panicking during a breach makes things worse—rebooting a server wipes RAM, and wiping a laptop destroys how the attacker got in. Phase 1 gives you a calm, repeatable script to follow under pressure.

#### NIST / SANS PICERL Phases
1. **Preparation**: Build jump bags, pre-test forensic collection scripts (KAPE / Velociraptor), centralize logs, set up out-of-band chat (never discuss IR on potentially compromised company email/Teams), verify offline immutable backups, and get written containment authority in advance.
2. **Identification**: Confirm it is a real incident, find **Patient Zero** (first compromised host/account), assign an Incident Commander, and start a timestamped **Master Evidence Log in UTC only**.
3. **Containment**:
   - *Short-term*: Network-isolate affected hosts via EDR or firewall/VLAN—**do not power off or reboot** a running system before capturing volatile memory.
   - *Long-term*: Disable compromised accounts, revoke active cloud/SSO refresh tokens (`Revoke-MgUserSignInSession`), sinkhole/block C2 domains, and lock down lateral paths (RDP/SMB/WinRM).
4. **Eradication**: Remove webshells, rogue services, scheduled tasks, WMI subscriptions, and backdoor accounts; patch the initial entry bug; rotate credentials (including a **double `krbtgt` reset** spaced 10+ hours apart if Active Directory Tier-0 was breached).
5. **Recovery**: Rebuild compromised hosts from known-good golden images, restore verified clean backups, reconnect in stages, and watch closely for re-infection.
6. **Lessons Learned**: Hold a blameless post-incident review within 7 days, close the blind spots you discovered, and update playbooks.

#### Order of Volatility (RFC 3227)
Always collect what disappears fastest first:
1. CPU registers / cache -> **RAM (Memory dump)** -> Running network connections, ARP/routing tables, logged-on users -> Temporary files (`/tmp`) -> **Disk image (`E01` / `dd`)** -> Remote logs and offline backups.
2. Generate a `SHA-256` hash immediately at collection, record chain of custody, and **analyze only verified copies**—never work directly on original evidence.

#### Phase 1 Checklist
- [ ] List all 6 PICERL phases and name one concrete action you take in each.
- [ ] Explain why you network-isolate a compromised server instead of pulling its power plug.
- [ ] Practice hashing and mounting a forensic image read-only in a lab VM.
- [ ] Understand why a single `krbtgt` reset is not enough after Domain Admin compromise (previous + current key history).

> **Done When:** You can walk through a mock breach scenario from initial phone call to post-incident review, collecting volatile RAM before disk and maintaining an unbroken UTC evidence log.

---

### Phase 2: Windows & Linux Host Forensics

In plain English, operating systems are notorious gossips. Even if an attacker clears Event Logs or deletes their malware `.exe`, dozens of other OS subsystems quietly remember what ran, when, and from what folder.

#### High-Value Windows Artifacts
- **Event Logs (`.evtx`)**:
  - `Security.evtx`: `4624`/`4625` (logons—watch Logon Type `3` network/PsExec and `10` RDP), `4648` (`runas` / explicit credentials), `4672` (admin privs assigned), `4688` (process creation), `4720`/`4732` (new user / local group add).
  - `System.evtx`: `7045` (new Windows service installed—classic PsExec/Cobalt Strike lateral movement signature).
  - `Sysmon/Operational.evtx`: Process tree (`1`), Network (`3`), DLL load (`7`), Remote thread (`8`), LSASS access (`10`), FileCreate (`11`), Registry (`12–14`), DNS (`22`).
  - `PowerShell/Operational.evtx` (`4104`), `TaskScheduler/Operational.evtx`, `TerminalServices-LocalSessionManager/Operational.evtx` (`21`, `24`, `25`).
- **Evidence of Execution** (proves a binary ran even if deleted):
  - **Prefetch** (`C:\Windows\Prefetch\*.pf`): Up to last 8 run timestamps + run count + loaded files/DLLs.
  - **Amcache (`Amcache.hve`) & Shimcache (`AppCompatCache`)**: Tracks executables seen or executed on the system (note: Shimcache records presence/execution hints, not always proof of execution by itself).
  - **BAM / DAM** & **UserAssist** (ROT-13 encoded GUI launches) & **SRUM (`SRUDB.dat`)** (network bytes sent/received per executable—great for spotting exfiltration).
- **File System & Persistence**:
  - **`$MFT` & `$UsnJrnl`**: Compare `$STANDARD_INFORMATION` timestamps against `$FILE_NAME` timestamps to catch **timestomping** (attackers backdating files to blend in with `System32`).
  - **`LNK` files, Jump Lists, Shellbags**: Show folders and files an interactive user opened (even on mounted USBs or network shares).
  - **Persistence locations**: `Run`/`RunOnce` keys, Services, Scheduled Tasks, WMI Event Subscriptions, Startup folders.

#### High-Value Linux Artifacts
- **Logs**: `/var/log/auth.log` or `/var/log/secure` (SSH/sudo), `wtmp` (`last`), `btmp` (`lastb` failed logins), `lastlog`, `/var/log/audit/audit.log`, web server access logs (`/var/log/nginx/`, `/var/log/apache2/`).
- **Persistence**: `/etc/crontab`, `/var/spool/cron/crontabs/`, `/etc/systemd/system/*.service`, `~/.ssh/authorized_keys`, `/etc/ld.so.preload` (userland rootkit hooking), `~/.bashrc` / `/etc/profile`.
- **Live Volatile State**: `ps auxf`, `/proc/<pid>/exe` (you can copy a running deleted binary right out of `/proc/<pid>/exe`!), `/proc/<pid>/cmdline`, `ss -tulnp`, `lsof -i`.

#### Phase 2 Checklist
- [ ] Explain how comparing `$STANDARD_INFORMATION` vs `$FILE_NAME` catches timestomping.
- [ ] Name 4 Windows artifacts that prove a program existed or executed even after `del malware.exe`.
- [ ] Complete [Investigating Windows](https://tryhackme.com/room/investigatingwindows), [Investigating Windows 2.0](https://tryhackme.com/room/investigatingwindows2), and [Investigating Windows 3.x](https://tryhackme.com/room/investigatingwindows3).
- [ ] Complete [Linux Server Forensics](https://tryhackme.com/room/linuxserverforensics) to trace a real Apache/Linux compromise end to end.

> **Done When:** Given a forensic triage package (`.evtx`, `.pf`, `$MFT`, Registry hives) or a compromised Linux disk image, you can identify the entry vector, persistence mechanism, and deleted attacker tools within 30 minutes.

---

### Phase 3: Memory Forensics, Disk Timelines & Ransomware Containment

In plain English, disk artifacts tell you what touched the hard drive, **RAM** tells you what was actively alive in the computer's brain at the moment of capture, and **super-timelines** stitch every clue into one chronological movie.

#### Memory Forensics with Volatility 3
RAM captures decrypted payloads, injected shellcode, hidden/unlinked processes, active network sockets, command histories, and cached plaintext/NTLM material:
- Look for **process hollowing & DLL injection**: executable memory marked `PAGE_EXECUTE_READWRITE` (`RWX`) containing an `MZ` header in `windows.malfind`, `svchost.exe` whose parent is *not* `services.exe`, or processes running out of `C:\Users\Public\` or `%TEMP%`.

#### Disk & Super-Timeline Analysis
- **Autopsy / The Sleuth Kit**: Carve deleted files, search keywords across unallocated space, filter known-good OS files (NSRL), and inspect browser/email/USB artifacts.
- **Eric Zimmerman Tools** (fast Windows CLI parsers): `MFTECmd` (`$MFT`), `EvtxECmd` (`.evtx`), `PECmd` (Prefetch), `RECmd` (Registry), `AppCompatCacheParser`, viewed in `Timeline Explorer`.
- **Plaso (`log2timeline` / `psort`) + Timesketch**: Combine `$MFT`, EVTX, Registry, Prefetch, browser history, and Linux logs into one unified UTC super-timeline so you can read attacker dwell time minute-by-minute.

#### Ransomware Containment & Triage Playbook
1. **Isolate immediately**: Cut SMB/RDP lateral movement, disable compromised VPN/domain accounts, and isolate hypervisor management (ESXi/vCenter) interfaces.
2. **Preserve evidence before wiping**: Dump RAM on at least one still-running impacted host; save the ransom note, an encrypted file sample, and any dropped tools (`Rclone`, `PsExec`, `AnyDesk`, `Cobalt Strike`).
3. **Identify strain & encryption path**: Check `ID Ransomware` / `No More Ransom` (sometimes free decryptors exist for older strains); check if Volume Shadow Copies were wiped (`vssadmin delete shadows`).
4. **Hunt the pre-encryption phase (Double Extortion)**: Modern ransomware gangs steal data days *before* encrypting. Hunt outbound firewall spikes, `Rclone` / `MegaSync` / `WinSCP` runs, and AD recon (`SharpHound`, `AdFind`) over the preceding 7–14 days.

#### Phase 3 Checklist
- [ ] Run `windows.info`, `windows.pstree`, `windows.psscan`, `windows.netscan`, `windows.cmdline`, and `windows.malfind` in Volatility 3 on a lab dump.
- [ ] Complete [Forensics](https://tryhackme.com/room/forensics), [Memory Forensics](https://tryhackme.com/room/memoryforensics), and [BP: Volatility](https://tryhackme.com/room/bpvolatility).
- [ ] Complete [Autopsy](https://tryhackme.com/room/autopsy2ze0) and [Overpass 2 - Hacked](https://tryhackme.com/room/overpass2hacked).
- [ ] Build a combined CSV super-timeline using Eric Zimmerman tools or Plaso and trace an intrusion from initial click to persistence.

> **Done When:** You can inspect an unfamiliar RAM dump in Volatility 3, spot an injected or masquerading process, dump its memory region for analysis, and map its network/disk activity onto a UTC timeline.

### Phase 4: Leading a Major Incident

Technical skill finds the attacker. Leadership decides how much damage the company takes.

- [ ] Run the **incident commander** role: one decision maker, one written timeline, set update times, and separate technical and leadership channels
- [ ] Work with legal, privacy, and communications teams on **notification deadlines**, evidence holds, and what can be said in public
- [ ] Align your plan with [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), which ties incident response to the NIST CSF 2.0 functions

**Portfolio Project:** Design and run a two-hour ransomware tabletop for a fictional company. Publish the scenario, timed events, decision log, and an after-action report with owners and due dates.

> **Done When:** Your after-action report lists at least five improvements, and each one has an owner, a due date, and a test that proves it is finished.

---

## Practice

### Volatility 3 Triage Cheat Sheet
```bash
# 1. Identify OS build & profile automatically
python3 vol.py -f memdump.raw windows.info

# 2. Check normal vs hidden/unlinked processes & parent-child tree
python3 vol.py -f memdump.raw windows.pstree
python3 vol.py -f memdump.raw windows.psscan

# 3. Inspect command-line arguments and active/closed network sockets
python3 vol.py -f memdump.raw windows.cmdline
python3 vol.py -f memdump.raw windows.netscan

# 4. Hunt injected code (RWX regions / unbacked memory) and loaded DLLs
python3 vol.py -f memdump.raw windows.malfind
python3 vol.py -f memdump.raw windows.dlllist --pid 1337

# 5. Dump suspicious process executable or injected memory section for YARA/Ghidra
python3 vol.py -f memdump.raw -o ./extracted/ windows.dumpfiles --pid 1337
```

### Live Linux Incident Triage (Read-Only Safe Commands)
```bash
# Spot processes running from deleted binaries or /tmp /dev/shm
ls -la /proc/*/exe 2>/dev/null | grep -E "deleted|/tmp|/dev/shm"

# Inspect network listeners and established outbound connections with owning PID
ss -tulnap

# Check recent SSH logins and failed brute-force bursts
last -a | head -n 25
lastb -a | head -n 25

# Check common persistence locations
ls -la /etc/cron* /var/spool/cron/crontabs/ /etc/systemd/system/
cat /etc/ld.so.preload 2>/dev/null
```

### Windows Forensic Triage with Eric Zimmerman Tools
```powershell
# Parse EVTX logs, Prefetch, and $MFT into clean CSVs for Timeline Explorer
EvtxECmd.exe -d C:\Evidence\Logs --csv C:\Analysis\ --csvf evtx_out.csv
PECmd.exe -d C:\Evidence\Prefetch --csv C:\Analysis\ --csvf prefetch_out.csv
MFTECmd.exe -f C:\Evidence\`$MFT --csv C:\Analysis\ --csvf mft_out.csv
```

### TryHackMe Hands-On Practice
1. **Disk & Host Forensics**
   - [Forensics](https://tryhackme.com/room/forensics) — Volatility & core forensic workflows
   - [Linux Server Forensics](https://tryhackme.com/room/linuxserverforensics) — Investigating a compromised Apache/Linux server
   - [Autopsy](https://tryhackme.com/room/autopsy2ze0) — Disk image analysis and artifact recovery
   - [Overpass 2 - Hacked](https://tryhackme.com/room/overpass2hacked) — Post-intrusion PCAP & Linux forensics
   - [Recovery](https://tryhackme.com/room/recovery) — Incident recovery challenge
2. **Memory Forensics**
   - [Memory Forensics](https://tryhackme.com/room/memoryforensics) — Volatility basics, process & network extraction
   - [BP: Volatility](https://tryhackme.com/room/bpvolatility) — Deep Volatility lab
3. **Windows Intrusion Investigation**
   - [Investigating Windows](https://tryhackme.com/room/investigatingwindows)
   - [Investigating Windows 2.0](https://tryhackme.com/room/investigatingwindows2)
   - [Investigating Windows 3.x](https://tryhackme.com/room/investigatingwindows3)
4. **Steganography & Hidden Artifact Triage**
   - [CC: Steganography](https://tryhackme.com/room/ccstego) · [Cicada-3301 Vol:1](https://tryhackme.com/room/cicada3301vol1) · [Musical Stego](https://tryhackme.com/room/musicalstego)

---

## Mistakes to avoid

1. **Rebooting or powering off a live infected server first**:
   - *Why it fails*: Fileless malware, Cobalt Strike beacons, injected shellcode, and active encryption keys vanish from RAM the instant power drops.
   - *Do this instead*: Network-isolate the host (`EDR isolate` or pull the switch/VLAN), capture RAM (`WinPmem` / `LiME`), and *then* decide on shutdown or imaging.
2. **Running your forensic tools directly from the suspect's `C:\` drive or trusting the suspect OS**:
   - *Why it fails*: Dropping tools onto the victim disk overwrites deleted evidence in unallocated clusters and alters `$MFT` timestamps; worse, a rootkit can lie to native `tasklist`/`ls`.
   - *Do this instead*: Run statically compiled tools from a clean read-only USB/network triage share, or analyze an offline disk/memory image on a separate DFIR workstation.
3. **Mixing local timezones instead of forcing UTC**:
   - *Why it fails*: Comparing a `PST` firewall log, an `EST` laptop event log, and a `UTC` CloudTrail log makes attackers appear to act *before* they logged in, ruining your timeline.
   - *Do this instead*: Convert every timestamp to **UTC (`YYYY-MM-DDTHH:MM:SSZ`)** from minute one.
4. **Rebuilding Patient Zero before finding how they got in**:
   - *Why it fails*: If an exposed VPN appliance or weak RDP password was the entry point, wiping the infected server just invites the attacker right back in 20 minutes later.
   - *Do this instead*: Confirm **root cause / initial access** and patch or close that vector before bringing systems back online.
5. **Only resetting `krbtgt` once (or skipping it) after an AD breach**:
   - *Why it fails*: Active Directory remembers the current AND previous `krbtgt` password hash so in-flight tickets don't break—meaning an attacker with a Golden Ticket can still forge tickets after one reset.
   - *Do this instead*: Perform **two** `krbtgt` resets (waiting at least the max TGT lifetime, usually 10 hours, between resets).
6. **Assuming ransomware is "just encryption"**:
   - *Why it fails*: Nearly all modern ransomware groups steal sensitive files days before encrypting. Ignoring exfiltration leaves you legally blindsided on breach-notification deadlines.
   - *Do this instead*: Always hunt `Rclone`, `Mega`, FTP, and unusual egress spikes in the days leading up to encryption.

---

## Free tools

| Category | Tools & References |
| :--- | :--- |
| **Live Windows Triage** | [Process Monitor](https://docs.microsoft.com/en-us/sysinternals/downloads/procmon), [Process Explorer](https://docs.microsoft.com/en-us/sysinternals/downloads/process-explorer), [Autoruns](https://docs.microsoft.com/en-us/sysinternals/downloads/autoruns), [TCPView](https://docs.microsoft.com/en-us/sysinternals/downloads/tcpview), [ProcDump](https://docs.microsoft.com) |
| **Rootkit / Integrity Checks** | [GMER](http://www.gmer.net/), [Malwarebytes Anti-Rootkit](https://www.malwarebytes.com), [TDSSKiller](https://usa.kaspersky.com), [Tripwire](https://www.tripwire.com), [Regshot](https://sourceforge.net) |
| **Memory Forensics** | Volatility 3, WinPmem / Magnet RAM Capture, LiME (Linux) |
| **Disk & Timeline** | Autopsy / The Sleuth Kit, KAPE, Velociraptor, Eric Zimmerman Tools, Plaso / Timesketch |
| **Media / File Metadata** | [ExifTool](https://github.com/exiftool/exiftool), [zsteg](https://github.com/zed-0xff/zsteg), [StegoVeritas](https://github.com/bannsec/stegoVeritas) |

---

## What to learn next

- Go deeper into disk internals and RAM carving in [Digital Forensics: Memory & Disk](./Digital-Forensics-Memory-and-Disk.md).
- Pair host evidence with packet captures in [Network Defense & PCAP Analysis](./Network-Defense-and-PCAP-Analysis.md).
- Reverse recovered malicious binaries in [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md).
