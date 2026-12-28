# Programming & Scripting

## Overview (In Plain English)

Security engineers do not rely solely on clicking buttons in tools someone else built. Whether you are filtering 500,000 log lines, querying a threat-intelligence API, automating a boring check, or reading an exploit script to verify it is safe before running it, coding and code-reading skills multiply everything you can do.

Think of scripting as building your own power tools. You do not need to be a senior software developer who builds massive apps from scratch. You need **automation fluency** (Bash, PowerShell, Python) to connect tasks together, plus **reading fluency** (C, Go, Rust, JavaScript, SQL) so code never looks like a black box.

---

## Before You Start (Prerequisites)

- **Prior Roadmaps:** [Linux & Windows Internals](./Linux-and-Windows-Internals.md) and [Home Lab & Virtualization](./Home-Lab-and-Virtualization.md).
- **Tools Needed:** Python 3, a Bash shell (Linux/macOS/WSL), PowerShell, `git`, `jq`, `ripgrep` (`rg`), and [VS Code](https://code.visualstudio.com/).

---

## Step-by-Step Learning Path

### Phase 1: Shell Scripting & Regular Expressions (Regex)

- [ ] **Write Clean Bash Scripts (Linux)** — Use variables, arrays, `if [[ ... ]]` checks, `for`/`while` loops, functions, exit codes (`$?`), and defensive headers (`set -euo pipefail`) so scripts fail safely instead of silently continuing.
- [ ] **Chain Unix Text Tools** — Parse messy log files by combining `grep`, `awk`, `sed`, `sort -u`, `uniq -c`, and `jq` (for JSON logs).
- [ ] **Automate Windows Tasks with PowerShell** — Master object pipelines (`Where-Object`, `Select-Object`, `Group-Object`, `Export-Csv`, `ConvertFrom-Json`) to inventory services, users, and Event Logs.
- [ ] **Learn Regular Expressions (Regex)** — Master anchors (`^`, `$`), character classes (`\d`, `\w`, `\s`), quantifiers (`*`, `+`, `?`, `{m,n}`), capture groups, and non-greedy matching (`*?`).
- [ ] **Apply Regex to Security** — Extract Indicators of Compromise (IPs, domains, SHA-256 hashes, URLs) from unstructured text, and understand why overly complex nested quantifiers cause slowdowns (ReDoS).

**You are ready to move on when...** you can write a short Bash or PowerShell script that reads a log file, filters for failed logins or error codes, and outputs a clean top-10 summary sorted by count.

### Phase 2: Python for Security & API Automation

- [ ] **Master Core Python Data Structures** — Feel comfortable using `list`, `dict`, `set`, list comprehensions, `pathlib` for paths, `argparse` for CLI flags, `subprocess` safely (as argument lists, avoiding `shell=True`), and `logging`.
- [ ] **Work with Files, Formats & Crypto Primitives** — Read and write `csv`, `json`, `xml.etree.ElementTree`, `base64`, `hashlib` (SHA-256/MD5), and binary structs (`struct`).
- [ ] **Automate HTTP & API Requests** — Use `requests` or `httpx` with sessions, custom headers, query parameters, JSON parsing, error handling, and polite rate-limit delays (`time.sleep`).
- [ ] **Understand Raw Sockets & Packets** — Build a basic TCP banner grabber with `socket` and learn how `scapy` reads/crafts packets in Python.
- [ ] **Build 3 Practical Mini-Tools** — Write (1) an IOC hash/IP checker script, (2) a web/auth log anomaly parser, and (3) a Base64/XOR string decoder for triage.

**You are ready to move on when...** you can write a 50-line Python script from scratch that takes a file path via `--input`, parses JSON or text lines, handles missing files cleanly, and saves structured results.

### Phase 3: Reading C, Go, Rust, JS & Query Languages

You do not need to write massive apps in every language—you need **reading fluency** to understand vulnerabilities, malware, and detections:

- [ ] **Read C / C++ Basics** — Understand pointers, stack vs heap (`malloc`/`free`), null-terminated strings, structs, and classic memory bugs (`strcpy`/`gets` buffer overflows, format strings, use-after-free, integer overflow) used in CVEs and Ghidra decompilation.
- [ ] **Read Go & Rust Basics** — Recognize Go `goroutines`, `channels`, and static binaries (common in modern cloud tools and C2s), and Rust `Result`/`Option`, ownership, and `unsafe` blocks (common in fast scanners like `feroxbuster` and `rustscan`).
- [ ] **Read JavaScript / TypeScript** — Spot dangerous DOM sinks (`innerHTML`, `eval`), `fetch()` API calls, and server-side Node/Express routes.
- [ ] **Use Query & Detection Languages** — Read basic SQL (`SELECT`, `JOIN`, `GROUP BY`), SIEM queries (Splunk SPL / KQL), and pattern rules (YARA and Sigma).
- [ ] **Inspect Git History for Secrets** — Practice running `git log -p` to spot accidentally committed API keys or passwords.

**You are ready to move on when...** you can open a 100-line C, Python, or JavaScript snippet from GitHub or an exploit advisory and explain in plain English what it does—and spot whether it is safe to test in a lab.

### Phase 4: Professional — Building Tools Other People Trust

A script solves your problem. A tool solves the problem for people who have never met you.

- [ ] Structure a project with **tests, type hints, logging, packaging, and clear errors**
- [ ] Handle **untrusted input, timeouts, retries, and rate limits**, and keep secrets out of code and logs
- [ ] Learn **Go or Rust** for fast single-file tools, and review AI-written code as strictly as code from a stranger

**Portfolio Project:** Publish one security tool on GitHub with tests, automated builds, a release, a security policy, and documentation. Ask two people to use it, and fix what confuses them.

**You are ready to move on when...** a stranger can install your tool, use it correctly from the README, and get a clear message when they give it bad input.

---

## How to Do It (Hands-On Practice)

### Safe Copy-Pasteable Snippets

```bash
# Bash: Extract and rank the top 10 source IPs from SSH failed logins
grep "Failed password" /var/log/auth.log \
  | grep -oE '([0-9]{1,3}\.){3}[0-9]{1,3}' \
  | sort | uniq -c | sort -nr | head -n 10
```

```python
# Python: Compute SHA-256 hash of any local file safely in chunks
import hashlib
from pathlib import Path

def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()

if __name__ == "__main__":
    sample = Path("example.txt")
    if sample.exists():
        print(f"{sha256_file(sample)}  {sample}")
```

### Mini-Project: Log Anomaly Parser (Python)
Create a sample `access.log` file with 20 lines of normal `200 OK` requests and 5 lines of `404` / `401` requests from a test IP. Write a Python script using `re` and `collections.Counter` to print every IP that triggers 3 or more `401`/`404` responses, along with the paths it requested.

### TryHackMe Hands-On Rooms

1. **Regex, Shell & Git**
   - [Regular Expressions (catregex)](https://tryhackme.com/room/catregex) — Regex syntax and pattern matching
   - [Bash Scripting](https://tryhackme.com/room/bashscripting) — Variables, arrays, conditionals, and automation
   - [Git Happens](https://tryhackme.com/room/githappens) — Reviewing `.git` history and exposed code
2. **Python & Web Scripting**
   - [Python Basics](https://tryhackme.com/room/pythonbasics) — Core syntax, loops, functions, files
   - [Python Playground](https://tryhackme.com/room/pythonplayground) — Applied Python problem solving
   - [Intro to PoC Scripting](https://tryhackme.com/room/intropocscripting) — Translating vulnerabilities into repeatable scripts
   - [Peak Hill](https://tryhackme.com/room/peakhill) — Python `pickle` / deserialization awareness
   - [JavaScript Basics](https://tryhackme.com/room/javascriptbasics) — Client-side logic and DOM basics
   - [Jupyter 101](https://tryhackme.com/room/jupyter101) — Interactive notebooks
3. **Systems & Detection Languages**
   - [Learn Rust](https://tryhackme.com/room/rust) — Rust syntax and systems foundations
   - [YARA](https://tryhackme.com/room/yara) — Writing pattern-matching rules for malware and files
   - [Intro to x86-64](https://tryhackme.com/room/introtox8664) — Bridge from C/systems code to assembly

---

## How NOT to Do It (Common Mistakes & Traps)

- **Trying to Master 5 Languages at Once:** Pick **Python + Bash** (and PowerShell if focusing on Windows) first. Build real small tools before touching C, Rust, or Go.
- **Blindly Running Random GitHub Exploits:** Never run a script you found online without reading every line first. Some "PoCs" contain hidden backdoors or destructive commands.
- **Using `subprocess.run(..., shell=True)` with Untrusted Input:** Passing filenames or user input directly into a shell string introduces command injection bugs into your own security tools.
- **Hardcoding API Keys in Scripts:** Never paste real VirusTotal, Shodan, or AWS keys directly into code you push to GitHub—use environment variables (`os.environ`).
- **Ignoring Error Handling:** A script without `try/except`, timeouts (`requests.get(..., timeout=10)`), or input checks will crash halfway through scanning a 1,000-line log file.

---

## Free Resources & Toolkit

| Tool / Resource | Purpose | Reference |
| :--- | :--- | :--- |
| **Python 3 (`requests`, `scapy`, `yara-python`)** | Security scripting, API clients, packet & malware automation | [python.org](https://www.python.org/) + PyPI |
| **PowerShell & Bash** | Host triage, log pipelines, OS automation | Built-in OS shells |
| **jq & ripgrep (`rg`)** | Fast JSON querying and regex search across logs/code | [jqlang.github.io/jq](https://jqlang.github.io/jq/) |
| **regex101** | Interactive regex tester with step-by-step explanations | [regex101.com](https://regex101.com/) |
| **Automate the Boring Stuff with Python** | Free beginner-friendly practical Python book | [automatetheboringstuff.com](https://automatetheboringstuff.com/) |

---

## How to Proceed Next

- **Next in Foundations:** Connect your scripting skills to how websites and browsers actually work in [Web Technologies & Browser Internals](./Web-Technologies-and-Browser-Internals.md).
- **Defensive Path:** Write YARA/Sigma rules and Python hunts in [Threat Hunting & Detection Engineering](../Defensive%20Security/Threat-Hunting-and-Detection-Engineering.md) and [AppSec & DevSecOps](../Defensive%20Security/AppSec-and-DevSecOps.md).
- **Offensive Path:** Turn manual web/binary bugs into clean test scripts in [Web Application Security](../Offensive%20Security/Web-Application-Security.md) and [Exploit Development & Binary Exploitation](../Offensive%20Security/Exploit-Dev-and-Binary-Exploitation.md).
