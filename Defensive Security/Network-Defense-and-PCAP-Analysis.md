# Network Defense & PCAP Analysis

Host logs can be cleared, spoofed, or missed on unmanaged appliances—but **the wire rarely lies**. This playbook covers packet-level forensics with Wireshark and TShark, behavioral network monitoring with Zeek, signature IDS/IPS with Suricata and Snort, WAF and firewall tuning, and hunting stealthy C2 beaconing and DNS tunneling.

---

## Overview (In Plain English)

When two computers talk over a network, every conversation leaves behind packets—like postal envelopes carrying sender addresses, receiver addresses, timestamps, and payloads. Even when attackers run malware on a printer, an IoT sensor, or a server with logging turned off, their traffic still has to cross switches, routers, and firewalls.

**Network Defense** puts sensors on that traffic so you can see who is talking to whom, block obvious attacks automatically, and record lightweight metadata (or full packet captures, **PCAPs**) for later forensics.

Even when traffic is encrypted with HTTPS/TLS, network analysis still catches attackers red-handed: you can see *which* domain was looked up right before a connection, *how regularly* a malware beacon phones home (every 60 seconds like a heartbeat), *who* is connecting directly to raw IP addresses without DNS, and *how much data* suddenly leaked out at 2 a.m.

---

## Before You Start (Prerequisites)

Make sure these networking building blocks are solid before dissecting PCAPs:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — Understand TCP 3-way handshakes, UDP, DNS records, HTTP requests/responses, TLS handshakes, SMB, and NAT.
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Connect network connections back to the local processes (`ss`, `netstat`, Sysmon Event ID 3) that opened them.
- [SOC Operations & SIEM](./SOC-Operations-and-SIEM.md) — Know how Zeek/Suricata logs get searched alongside host telemetry.

---

## Step-by-Step Learning Path

Move step-by-step from reading raw packets manually, to running automated network sensors (Zeek & Suricata), to hunting covert encrypted channels and C2 beacons.

---

### Phase 1: Packet Capture & Wireshark / TShark Fundamentals

In plain English, Phase 1 teaches you how to grab traffic off a wire without dropping packets, and how to slice a 5-gigabyte capture down to the 12 suspicious packets that actually matter.

#### Core Packet Analysis Skills
- **How Traffic Is Captured**:
  - **SPAN / Mirror Port** (switch copies port traffic to your sensor) vs. **Network TAP** (passive hardware splitter—never drops packets under heavy switch load).
  - **Capture Filters (BPF)** vs. **Display Filters**: BPF (`tcp port 443 and host 10.0.0.5`) decides what gets saved to disk during capture; Wireshark display filters (`http.request.method == "POST"`) hide noise while inspecting an existing PCAP.
- **Wireshark Investigator Workflow**:
  - Open *Statistics -> Protocol Hierarchy*, *Conversations*, *Endpoints*, and *IO Graphs* first—huge spikes or weird protocols (like heavy ICMP or DNS) jump out in 10 seconds.
  - Right-click -> *Follow -> TCP / HTTP / TLS Stream* to read an entire conversation like a script.
  - Use *File -> Export Objects* (`HTTP`, `SMB`, `IMF`, `TFTP`) to pull out downloaded scripts, executables, or stolen documents right from the capture.
  - Decrypt TLS in controlled lab/proxy setups using `SSLKEYLOGFILE` (session keys exported by the browser/client).
- **TShark CLI Speed**: Never load a multi-gigabyte PCAP straight into GUI Wireshark—filter and summarize with `tshark` on the command line first.

#### Phase 1 Checklist
- [ ] Explain the difference between a BPF capture filter and a Wireshark display filter.
- [ ] Use Wireshark *IO Graphs* and *Conversations* to identify the top talker and biggest data transfer in a PCAP.
- [ ] Export an executable or script from a PCAP using *Export Objects -> HTTP* or *SMB* and compute its `SHA-256`.
- [ ] Complete [TShark](https://tryhackme.com/room/tshark), [HTTP in Detail](https://tryhackme.com/room/httpindetail), and [DNS in Detail](https://tryhackme.com/room/dnsindetail).

> **Done When:** Given an unknown `.pcap`, you can extract top talkers, list every DNS domain queried, follow an HTTP/TCP stream, and recover a transferred payload in under 10 minutes using TShark and Wireshark.

---

### Phase 2: Network Security Monitoring (Zeek, Suricata, Snort) & Perimeter Controls

In plain English, nobody has disk space to store full PCAPs for a whole year. Instead, you run **Zeek** (to write compact, searchable logs of every connection) alongside **Suricata/Snort** (to fire signature alerts on known-bad traffic), backed by properly tuned firewalls, WAFs, and honeypots.

#### Zeek (Metadata & Behavioral Telemetry)
- **Zeek** (formerly Bro) does not just match bad strings—it parses protocols into clean structured logs (`conn.log`, `dns.log`, `http.log`, `ssl.log`, `x509.log`, `files.log`, `smb_files.log`, `notice.log`).
- Every event shares a unique connection ID (`uid`), so you can pivot straight from a suspicious TLS certificate in `x509.log` to its exact connection duration and byte count in `conn.log`.
- Query Zeek logs effortlessly with `zeek-cut` in bash or ingest them as JSON into Splunk/Elastic.

#### Suricata & Snort (Signature IDS/IPS)
- **IDS vs. IPS**: Passive **IDS** watches a TAP/SPAN copy and alerts without breaking anything. Inline **IPS** sits in the path of live traffic and drops bad packets—meaning a bad IPS rule causes a real outage.
- **Rule Anatomy**: `action protocol src_ip src_port -> dst_ip dst_port (msg:"..."; flow:...; content:"..."; pcre:"..."; sid:...; rev:1;)`
- **Smart Tuning**: Define `$HOME_NET` and `$EXTERNAL_NET` accurately, turn off rule categories for tech you don't run (like SCADA rules in an office subnet), use `threshold.conf` / `suppress` for noisy authorized vulnerability scanners, and always replay PCAPs (`suricata -r test.pcap`) before pushing a rule to IPS inline mode.

#### Firewalls, WAFs & Deception (Honeypots)
- **Firewalls & Layer 2 Defense**: Enforce **egress allowlisting** on servers (why does a database server need outbound internet access at all?), block GeoIP/known-bad feeds carefully, and enable Dynamic ARP Inspection (DAI) or tools like `XArp` / `ArpON` on sensitive VLANs to catch ARP spoofing.
- **WAF Tuning**: Always deploy OWASP Core Rule Set (CRS) in *Detection/Log-Only* mode first, review anomaly scores on real user traffic, add **per-parameter exclusions** rather than turning off entire SQLi/XSS rule groups, and validate blocking with `WAFW00F` or authorized tests.
- **Honeypots**: Place fake decoy services (`Modern Honey Network`, `KFSensor`, `Artillery`) on unused internal IPs. No legitimate employee ever touches a decoy IP—so any connection to it is an instant, near-zero-false-positive lateral movement alert.

#### Phase 2 Checklist
- [ ] Explain why Zeek metadata logs are kept for months/years even when full PCAPs rotate out in days.
- [ ] Write a valid Suricata rule with `flow`, `content`, `sid`, and `rev`, and test it offline with `suricata -r`.
- [ ] Explain the difference between running a WAF/IPS in Detection mode vs. Inline Blocking mode.
- [ ] Complete [h4cked](https://tryhackme.com/room/h4cked) and [Overpass 2 - Hacked](https://tryhackme.com/room/overpass2hacked).

> **Done When:** You can inspect Zeek `conn.log`/`dns.log`/`http.log` to reconstruct an attacker's movement and write + test a custom Suricata signature against a sample PCAP without syntax errors.

---

### Phase 3: Detecting C2 Beaconing, Encrypted Channels & DNS Tunneling

In plain English, modern attackers encrypt their traffic over HTTPS or hide data inside DNS requests so simple keyword signatures miss them. Phase 3 teaches you how to catch them using **timing, math, and protocol behavior** instead of payload strings.

#### Hunting C2 & Beaconing
- **Periodicity & Jitter**: Malware implants "phone home" for commands on a timer (e.g., every 60 seconds +/- 10% random jitter). Look for tight clustering of inter-arrival times (`delta_t`), tiny uniform response sizes, and low `orig_bytes` vs `resp_bytes` variance across hundreds of connections.
- **Encrypted Channel Clues (Without Decrypting TLS)**:
  - **JA3 / JA3S / JA4 Fingerprints**: TLS client/server hello hashes identify *what program* actually started the TLS session—catching a Python script or Cobalt Strike beacon pretending to be Chrome over port 443.
  - **Certificate Red Flags (`x509.log`)**: Self-signed certs on external servers, brand-new Let's Encrypt certs for gibberish domains, mismatched Subject Alternative Names (SAN), or default framework certs.
  - **Direct-to-IP HTTPS**: A workstation connecting straight to `https://203.0.113.45` with zero preceding DNS lookup in `dns.log` is almost never normal web browsing.

#### Detecting DNS Tunneling & DGA
- Look in `dns.log` or PCAPs for:
  - Abnormally long subdomains (`>50` characters) packed with Base32/Base64/Hex entropy (e.g., `a9f4c82b1e...evil.com`).
  - Unusual spikes in `TXT`, `NULL`, `CNAME`, or `MX` queries to one obscure domain.
  - Huge waves of `NXDOMAIN` (non-existent domain) replies from one workstation—classic sign of a **DGA (Domain Generation Algorithm)** trying hundreds of random backup C2 domains until one resolves.
- **Automated Scoring**: Run **RITA** (Real Intelligence Threat Analytics) against Zeek logs to score beacons, long connections, and DNS tunneling candidates automatically.

#### Phase 3 Checklist
- [ ] Explain what JA3/JA4 fingerprints reveal even when HTTPS payloads are encrypted.
- [ ] Identify three DNS anomalies that separate DNS tunneling from normal CDN traffic.
- [ ] Complete [Carnage](https://tryhackme.com/room/c2carnage) and [CCT2019](https://tryhackme.com/room/cct2019).
- [ ] Practice sorting a Zeek `conn.log` by connection count and byte consistency to spot a simulated beacon.

> **Done When:** Given a PCAP or Zeek log set containing encrypted HTTPS C2 or DNS tunneling mixed into normal web traffic, you can isolate the malicious destination IP/domain and prove *why* it is a beacon or tunnel.

### Phase 4: Professional — Visibility Architecture for Encrypted Networks

Most traffic is encrypted, so good results depend on where you place sensors and what metadata you keep.

- [ ] Design **sensor placement** for internet edges, data centers, and cloud VPCs, and write down the blind spots that remain
- [ ] Plan **retention**: a few days of full packets, months of flow and Zeek logs, and a cost estimate for both
- [ ] Handle **QUIC, encrypted DNS, and Encrypted Client Hello**, which remove some fields that older detections depend on

**Portfolio Project:** Build a lab sensor with Zeek and Suricata. Publish a detection for beaconing, its test traffic, its false-positive rate on normal traffic, and a network visibility diagram.

> **Done When:** You can name three things your sensor cannot see, and explain which endpoint or cloud log fills each gap.

---

## How to Do It (Hands-On Workflow & Practice)

### TShark & Zeek Fast Investigation Commands
```bash
# 1. Summarize IP conversations (spot top exfiltration talkers instantly)
tshark -r capture.pcap -q -z conv,ip

# 2. List most frequent DNS queries (spot tunneling / DGA / beacons)
tshark -r capture.pcap -Y "dns.flags.response == 0" -T fields -e ip.src -e dns.qry.name | sort | uniq -c | sort -nr | head -n 30

# 3. Extract HTTP hosts, methods, URIs, and User-Agents
tshark -r capture.pcap -Y "http.request" -T fields -e frame.time -e ip.src -e http.host -e http.request.method -e http.request.uri -e http.user_agent

# 4. Find TLS connections with no SNI or self-signed/suspicious server names
tshark -r capture.pcap -Y "tls.handshake.type == 1" -T fields -e ip.src -e ip.dst -e tls.handshake.extensions_server_name

# 5. Pivot on Zeek logs using zeek-cut (duration, bytes, destination)
cat conn.log | zeek-cut id.orig_h id.resp_h id.resp_p proto duration orig_bytes resp_bytes | sort -k6 -rn | head -n 20
```

### Custom Suricata Rule Example + Verification
```suricata
alert http $HOME_NET any -> $EXTERNAL_NET any (msg:"CUSTOM Outbound PowerShell User-Agent"; flow:established,to_server; http.user_agent; content:"WindowsPowerShell"; nocase; sid:9000001; rev:1;)
```
Test it safely offline before deploying:
```bash
suricata -T -c /etc/suricata/suricata.yaml
suricata -r sample_traffic.pcap -S custom.rules -l ./logs/
cat ./logs/fast.log
```

### Safe PCAP Triage Walkthrough (5-Minute Drill)
1. **Run `tshark -r suspect.pcap -q -z io,phs`** -> Check Protocol Hierarchy for unexpected protocols (e.g., `smb`, `ftp`, `irc`, huge `dns`).
2. **Run `tshark -r suspect.pcap -q -z conv,ip`** -> Note the internal host sending or receiving abnormal megabytes.
3. **Check DNS first (`dns.qry.name`)** -> Correlate what domain was resolved seconds before the big outbound TCP flow started.
4. **Extract payloads** -> In Wireshark, use *Export Objects -> HTTP/SMB*, save to an isolated analysis folder, and hash them (`sha256sum`)—never double-click them on your host OS!

### TryHackMe Hands-On Practice
1. **Packet & Protocol Tooling**
   - [TShark](https://tryhackme.com/room/tshark) — Display filters, field extraction, packet forensics
   - [HTTP in Detail](https://tryhackme.com/room/httpindetail) · [DNS in Detail](https://tryhackme.com/room/dnsindetail)
2. **PCAP Attack & C2 Investigations**
   - [h4cked](https://tryhackme.com/room/h4cked) — Reconstructing an attacker intrusion from PCAP and logs
   - [Carnage](https://tryhackme.com/room/c2carnage) — Malicious traffic, C2 channels, and payload extraction via Wireshark
   - [CCT2019](https://tryhackme.com/room/cct2019) — Multi-stage packet analysis challenge
   - [Overpass 2 - Hacked](https://tryhackme.com/room/overpass2hacked) — Investigating a compromised server via PCAP

---

## How NOT to Do It (Common Analyst & Engineering Mistakes)

1. **Ignoring baseline normal traffic**:
   - *Why it fails*: Windows Telemetry, Slack, Chrome updates, and cloud health-checks all beacon on regular timers too. Without knowing your normal baseline, you will chase benign software for hours.
   - *Do this instead*: Filter out verified vendor CDN/OS telemetry domains and compare against normal peer hosts in the same subnet.
2. **Turning on IPS inline blocking on Day 1 without tuning**:
   - *Why it fails*: Default community rules fire on internal vulnerability scanners, backup jobs, and weird custom apps—dropping legitimate production traffic immediately.
   - *Do this instead*: Run new rules in passive **IDS/alert-only** mode for 2–4 weeks, tune `$HOME_NET` and false positives, and promote only high-confidence rules to inline drop.
3. **Blinding your sensors with bad NAT placement**:
   - *Why it fails*: Placing a sensor *outside* a NAT firewall logs every internal workstation as one single public IP, making it impossible to know which infected laptop sent the traffic.
   - *Do this instead*: Tap internal segments *before* NAT (or correlate firewall NAT translation logs + DHCP leases with timestamps).
4. **Disabling whole WAF rule categories to fix one broken form**:
   - *Why it fails*: Turning off all SQLi rules because one search box had weird characters leaves the entire website wide open.
   - *Do this instead*: Write a targeted exclusion scoped strictly to that single URL path and parameter name.
5. **Assuming "Port 443 = HTTPS"**:
   - *Why it fails*: Attackers routinely run SSH, raw binary C2, or custom TCP tunnels over port 443 to slip past lazy port-based firewall rules.
   - *Do this instead*: Rely on protocol-aware parsing (Zeek `service` field / NGFW App-ID) rather than trusting port numbers alone.

---

## Free Tools & Resources

| Category | Tools & References |
| :--- | :--- |
| **Packet Capture & Dissection** | [Wireshark](https://www.wireshark.org), [Tcpdump](https://www.tcpdump.org/manpages/tcpdump.1.html), TShark, [Xplico](https://www.xplico.org), NetworkMiner |
| **IDS / IPS / NSM** | [Zeek (BroIDS)](https://www.zeek.org), [Suricata](https://suricata.io), [Snort](https://www.snort.org), [AlienVault OSSIM](https://www.alienvault.com), RITA |
| **Firewalls & L2 Defense** | [pfSense](https://www.pfsense.org), [Sophos XG](https://www.sophos.com), [XArp](http://www.xarp.net), [ArpON](https://sourceforge.net) |
| **WAF & DDoS Protection** | ModSecurity + OWASP CRS, [Cloudflare](https://www.cloudflare.com), [Barracuda WAF](https://www.barracuda.com), [Qualys WAF](https://www.qualys.com), [WAFW00F](https://github.com/EnableSecurity/wafw00f) |
| **Honeypots** | [Modern Honey Network (MHN)](https://github.com/pwnlandia/mhn), [KFSensor](http://www.keyfocus.net), [Artillery](https://github.com/BinaryDefense/artillery), [Honeyd](http://www.honeyd.org) |
| **PCAP Practice Archives** | [Malware-Traffic-Analysis.net](https://www.malware-traffic-analysis.net/), [CyberDefenders](https://cyberdefenders.org/) |

---

## How to Proceed Next

- Feed Zeek and Suricata insights into custom detections in [Threat Hunting & Detection Engineering](./Threat-Hunting-and-Detection-Engineering.md).
- Reverse-engineer malicious payloads carved out of PCAPs in [Malware Analysis & Reverse Engineering](./Malware-Analysis-and-Reverse-Engineering.md).
- Pair wire evidence with host memory/disk artifacts in [Incident Response & DFIR](./Incident-Response-and-DFIR.md).
