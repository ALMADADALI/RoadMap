# Digital Forensics: Memory & Disk

## Overview (In Plain English)

When a computer is hacked, the attacker almost always leaves footprints behind—even if they delete their malware and clear the obvious event logs. **Digital Forensics** is the science of capturing those footprints safely without accidentally smudging them, and reconstructing **exactly what happened, minute by minute**.

Why split **Memory (RAM)** and **Disk** forensics?
- **Memory (RAM)** is like the crime scene *while the intruder is still inside*: it holds running hidden processes, injected shellcode, unencrypted payloads, active network connections, and passwords sitting in plaintext—all of which **vanish the instant someone pulls the power cord**.
- **Disk** is the long-term filing cabinet: even after a reboot or file deletion, Windows and Linux quietly track every program ever launched, every USB drive plugged in, every folder opened, and every file created or renamed inside hidden system databases.

This roadmap walks you step-by-step through forensic acquisition (Order of Volatility and Chain of Custody), live **Volatility 3** memory analysis, deep **Windows NTFS/Registry/Execution artifacts** (`$MFT`, `$UsnJrnl`, Amcache, Shimcache, Prefetch), and building investigations with **Eric Zimmerman's tools** and **Autopsy**.

---

## Before You Start (Prerequisites)

Make sure you know how operating systems store files, processes, and logs before dissecting raw disk/RAM images:

- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Windows Registry hives, processes/DLLs, NTFS file paths, and Linux `/proc`
- [Incident Response & DFIR](./Incident-Response-and-DFIR.md) — The big-picture PICERL response lifecycle and containment rules
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — Why `SHA-256` hashing proves evidence was never altered

---

## Step-by-Step Learning Path

In forensics, **process matters as much as skill**: mishandling evidence can destroy volatile clues or make findings inadmissible.

### Phase 1: Order of Volatility, Acquisition & Chain of Custody

Capture evidence in the right order and prove nobody tampered with it.

- [ ] Memorize **RFC 3227 Order of Volatility** (most fragile first):
  1. CPU registers & cache
  2. **RAM / Memory** (plus swap/pagefile)
  3. Live network connections, ARP cache, routing table, running process list
  4. Temporary filesystems (`/tmp`, mounted RAM disks)
  5. **Hard Disk / SSD / Cloud EBS Volume Snapshots**
  6. Remote logs, backups, archival media
- [ ] Practice **Memory Acquisition** safely on lab VMs using **WinPmem** or **Magnet RAM Capture** (Windows), **AVML** or **LiME** (Linux), or hypervisor snapshots (`.vmem` / `.mem`)
- [ ] Practice **Disk Acquisition** using **FTK Imager**, **`dd` / `dc3dd`**, or **KAPE** (for fast targeted triage collections instead of waiting hours to copy a 2 TB drive!)
- [ ] Maintain **Chain of Custody & Integrity**: compute `SHA-256` hashes at collection time, document *who/what/when/where* in UTC, lock originals in read-only storage (hardware write-blockers for physical drives), and **always analyze a verified copy**

**Done When:** You can acquire a memory dump and a targeted triage image from a lab VM, generate `SHA-256` hashes for both, and explain why shutting down a suspect server before dumping RAM is usually a mistake.

### Phase 2: Memory Forensics with Volatility 3

Uncover stealthy malware, injected code, and network activity directly from RAM dumps.

- [ ] Set up **Volatility 3** cleanly (Python 3 virtual environment) and verify symbol table downloads
- [ ] Run the core **Windows Memory Triage Workflow**:
  - `windows.info` — OS build, architecture, kernel base, capture timestamp
  - `windows.pstree` vs. `windows.psscan` — spot hidden/unlinked processes (`psscan` finds processes `pslist` misses!) and weird parent-child trees (`winword.exe` -> `cmd.exe`, or `svchost.exe` not under `services.exe`)
  - `windows.cmdline` & `windows.envars` — recover full attacker command lines and staged variables
  - `windows.netscan` — find active, listening, or recently closed C2 sockets and which PID owned them
  - `windows.malfind` — locate `PAGE_EXECUTE_READWRITE` memory regions containing unbacked shellcode or injected PE headers (`4d 5a` / `MZ`)
  - `windows.dlllist` & `windows.handles` — verify loaded DLLs and open file/mutex/registry handles
  - `windows.dumpfiles` / `--dump` — carve suspicious executables or injected DLLs straight out of RAM for malware analysis
- [ ] Run core **Linux Memory Triage** (`linux.bash`, `linux.pslist`, `linux.lsof`, `linux.check_syscall`, `linux.lsmod`) to catch hidden rootkits and in-memory bash commands

**Done When:** Given a Windows memory dump, you can identify the malicious process by abnormal parent/path, extract its network C2 IP, locate an injected memory region with `malfind`, and dump the suspicious binary out of RAM.

### Phase 3: Windows Disk Artifacts, Zimmerman Tools & Autopsy

Reconstruct attacker activity across weeks or months using filesystem, execution, and Registry forensics.

- [ ] Master **NTFS Filesystem Forensics**:
  - **`$MFT` (Master File Table)**: every file's size, parent folder, and MACB timestamps; compare `$STANDARD_INFORMATION` (`$SI`) vs. `$FILE_NAME` (`$FN`) timestamps to catch **timestomping**!
  - **`$UsnJrnl` (`$J`)** & **`$LogFile`**: NTFS change journal recording file creations, renames, and deletions (crucial for tracing ransomware encryption or deleted attacker tools)
- [ ] Master **Evidence of Program Execution** on Windows:
  - **Prefetch (`C:\Windows\Prefetch\*.pf`)**: run count, last 8 execution timestamps, and files/DLLs referenced
  - **Amcache (`Amcache.hve`)**: SHA-1 hashes, paths, publisher info of executed binaries
  - **Shimcache (`SYSTEM\CurrentControlSet\Control\Session Manager\AppCompatCache`)**: programs observed by OS compatibility engine (even if deleted!)
  - **BAM / DAM** & **UserAssist** (GUI launches in `NTUSER.DAT`, ROT-13 encoded)
  - **SRUM (`SRUDB.dat`)**: per-application network bytes sent/received and CPU usage over 30–60 days
- [ ] Master **Registry, Folder Access & Persistence Artifacts**:
  - **Shellbags** (`UsrClass.dat` / `NTUSER.DAT`): proves a user opened specific folders—even deleted ones or network/USB shares!
  - **LNK Files & Jump Lists**: target paths, volume serial numbers, timestamps of opened files
  - **USB History**: `SYSTEM\CurrentControlSet\Enum\USBSTOR`
- [ ] Process artifacts cleanly using **Eric Zimmerman's CLI Tools** (`MFTECmd`, `PECmd`, `AmcacheParser`, `AppCompatCacheParser`, `RECmd`, `EvtxECmd` + **Timeline Explorer**), **Autopsy**, and **Plaso (`log2timeline`)** super-timelines

**Done When:** You can parse `$MFT`, Prefetch, and `NTUSER.DAT` from a test Windows image using Eric Zimmerman tools or Autopsy, spot a simulated timestomped or deleted executable, and assemble a chronological UTC timeline.

### Phase 4: Professional — Defensible Findings and Expert Reporting

A finding is only useful if another examiner can repeat it and a non-technical reader can trust it.

- [ ] Validate every key finding with a **second tool or by hand** (for example, parse one Prefetch or `$MFT` record in a hex editor)
- [ ] Separate **fact, interpretation, and opinion** in writing, and state what the evidence cannot prove (Shimcache alone does not prove execution on modern Windows)
- [ ] Plan acquisition for **encrypted disks, SSDs with TRIM, cloud snapshots, and mobile devices**, where the classic pull-the-plug method loses evidence

**Portfolio Project:** Work a public practice image from start to finish and publish a full report: chain of custody, hashes, method, UTC timeline, findings, limits, and an executive summary.

**Done When:** A peer can follow your report with the same image and reach the same three main findings without asking you a question.

---

## How to Do It (Hands-On Practice)

### 1. Volatility 3 Essential Investigation Commands

```bash
# 1. Verify OS profile and dump metadata
python3 vol.py -f suspect.raw windows.info

# 2. Check process tree (normal vs. pool scan for hidden/terminated processes)
python3 vol.py -f suspect.raw windows.pstree
python3 vol.py -f suspect.raw windows.psscan

# 3. Inspect command lines and network sockets
python3 vol.py -f suspect.raw windows.cmdline
python3 vol.py -f suspect.raw windows.netscan

# 4. Hunt injected code / process hollowing and dump suspicious memory pages
mkdir -p ./carved
python3 vol.py -f suspect.raw -o ./carved windows.malfind --dump
```

### 2. Eric Zimmerman CLI Workflow (Windows DFIR Workstation)

```powershell
# Parse $MFT to CSV for super-fast searching in Timeline Explorer
MFTECmd.exe -f "D:\Evidence\C\`$MFT" --csv "D:\Analysis\CSV" --csvf mft.csv

# Parse NTFS $UsnJrnl ($J) alongside $MFT to resolve full paths of deleted files
MFTECmd.exe -f "D:\Evidence\C\`$Extend\`$UsnJrnl:`$J" -m "D:\Evidence\C\`$MFT" --csv "D:\Analysis\CSV" --csvf usnjrnl.csv

# Parse all Prefetch files into a single execution timeline CSV
PECmd.exe -d "D:\Evidence\C\Windows\Prefetch" --csv "D:\Analysis\CSV" --csvf prefetch.csv

# Parse Amcache and Shimcache
AmcacheParser.exe -f "D:\Evidence\C\Windows\AppCompat\Programs\Amcache.hve" --csv "D:\Analysis\CSV"
AppCompatCacheParser.exe -f "D:\Evidence\C\Windows\System32\config\SYSTEM" --csv "D:\Analysis\CSV"

# Parse all exported .evtx logs into one unified CSV
EvtxECmd.exe -d "D:\Evidence\C\Windows\System32\winevt\Logs" --csv "D:\Analysis\CSV" --csvf evtx.csv
```

### 3. Hands-On Labs (TryHackMe)

- [Memory Forensics](https://tryhackme.com/room/memoryforensics) — Extract processes, command history, and hidden artifacts from RAM
- [BP: Volatility](https://tryhackme.com/room/bpvolatility) — Full Volatility memory-analysis challenge
- [Autopsy](https://tryhackme.com/room/autopsy2ze0) — Disk image ingestion, deleted file recovery, and artifact timeline analysis
- [Forensics](https://tryhackme.com/room/forensics) — Foundational disk and memory investigation skills
- [REvil Corp](https://tryhackme.com/room/revilcorp) — Investigate a realistic ransomware intrusion

---

## How NOT to Do It (Mistakes & Traps)

- **Rebooting or shutting down a compromised machine "to be safe"**: Turning off power wipes RAM—destroying fileless malware, encryption keys, unlogged network sockets, and injected shellcode forever. Use network isolation (`EDR isolate` or pull the Ethernet cable / disable Wi-Fi) first.
- **Running forensic tools directly off a live suspect drive without capturing first (or writing output to the suspect disk)**: Writing 2 GB of output logs onto `C:\` overwrites unallocated clusters containing the exact deleted malware or `$UsnJrnl` entries you wanted to recover!
- **Trusting `$STANDARD_INFORMATION` timestamps blindly**: Tools like `timestomp` easily backdate `$SI` Created/Modified times to match `2019` Windows system files. Always cross-check `$FN` (`$FILE_NAME`) timestamps in `$MFT` and `$UsnJrnl` sequence numbers.
- **Confusing Shimcache (`AppCompatCache`) with guaranteed execution**: Shimcache records binaries Windows *examined* (for example, just browsing a folder in Explorer or checking compatibility)—unlike **Prefetch** or **BAM**, Shimcache alone does not prove a binary actually ran without corroboration.
- **Mixing local timezones in timelines**: Daylight savings and different user timezones ruin incident reconstruction. Convert **every** artifact and log strictly to **UTC** from minute one.

---

## Free Tools & Resources

| Tool / Resource | Purpose | Link |
| :--- | :--- | :--- |
| **Volatility 3** | Industry-standard open-source RAM forensics framework | [volatilityfoundation.org](https://www.volatilityfoundation.org/) |
| **Eric Zimmerman Tools + Timeline Explorer** | Gold-standard suite for `$MFT`, `$UsnJrnl`, Prefetch, Registry & EVTX | [ericzimmerman.github.io](https://ericzimmerman.github.io/) |
| **KAPE** | Fast targeted artifact collection & automated parsing (free for individual/triage use) | [kroll.com/en/services/cyber-risk/incident-response-litigation-support/kroll-artifact-parser-extractor-kape](https://www.kroll.com/en/services/cyber-risk/incident-response-litigation-support/kroll-artifact-parser-extractor-kape) |
| **Autopsy / The Sleuth Kit** | Graphical open-source disk image browser, file carver & timeline tool | [autopsy.com](https://www.autopsy.com/) |
| **Velociraptor** | Remote fleet-wide artifact collection & live DFIR | [docs.velociraptor.app](https://docs.velociraptor.app/) |
| **Plaso (`log2timeline`) & Timesketch** | Build and collaborate on massive multi-source UTC super-timelines | [timesketch.org](https://timesketch.org/) |
| **SANS DFIR Posters** | Free printable cheat sheets for Windows Artifacts, Memory & Linux Forensics | [sans.org/posters](https://www.sans.org/posters/) |

---

## How to Proceed Next

- Tie forensic discoveries back into full-scale containment and recovery in [Incident Response & DFIR](./Incident-Response-and-DFIR.md)
- Reverse engineer binaries you carved out of RAM or disk in [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md)
- Correlate host forensic timelines with packet captures in [Network Defense & PCAP Analysis](./Network-Defense-and-PCAP-Analysis.md)
