# Wireless, IoT, and Hardware Hacking Roadmap

Offensive assessment of 802.11 Wi-Fi networks, Bluetooth/BLE, software-defined radio (SDR), embedded IoT firmware, hardware debug interfaces (UART/JTAG/SPI), and industrial control systems (ICS/OT).

---

## Overview (In Plain English)

Not every computer looks like a laptop or cloud server. Wi-Fi routers, smart locks, medical sensors, factory controllers, and wireless key fobs all run small computers inside plastic boxes—and many of them ship with weak wireless settings, hardcoded root passwords inside their firmware, or exposed debugging pins right on the circuit board.

This roadmap takes you from the airwaves down to the silicon in three layers:
- **Wireless (Wi-Fi & Bluetooth):** Auditing how devices talk over radio waves (`802.11` Wi-Fi, BLE) in a home lab Faraday/isolated setup.
- **Firmware & Radio (IoT & SDR):** Unpacking the software image (`firmware.bin`) inside a router or camera to find hardcoded secrets, and inspecting sub-GHz radio signals with a cheap USB SDR dongle.
- **Physical Board & Industrial Systems (Hardware & ICS/OT):** Connecting directly to circuit-board debug ports (`UART`, `SPI`, `JTAG`) and understanding industrial protocols like Modbus safely.

Because wireless signals cross walls and hardware devices can be permanently bricked—or control physical machinery—strict physical isolation and explicit authorization matter here more than anywhere else.

---

## Before You Start (Prerequisites)

Make sure your networking, Linux CLI, and basic cryptography skills are solid before attaching wireless adapters or hardware probes:

- [Networking & Protocols](../Foundations/Networking-and-Protocols.md) — MAC addresses, 802.11 frames vs. Ethernet, DHCP/EAP, and TCP/UDP basics
- [Linux & Windows Internals](../Foundations/Linux-and-Windows-Internals.md) — Linux network interfaces, SquashFS/embedded Linux filesystems, and serial terminals
- [Cryptography & PKI](../Foundations/Cryptography-and-PKI.md) — PSK vs. Enterprise PKI/RADIUS (`PEAP`/`EAP-TLS`), hashing, and why weak passphrases crack fast
- [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) — Using Shodan/Censys safely to understand exposed IoT/OT footprints (never touching live targets)

---

## Step-by-Step Learning Path

### Phase 1: Beginner — 802.11 Wireless Fundamentals and IoT Recon

In Phase 1, you learn how Wi-Fi works at the packet level and practice capturing and auditing handshakes strictly against your **own** dedicated lab router.

- [ ] Understand **802.11 architecture & monitor mode**: channels, BSSID vs. ESSID, management/control/data frames, managed vs. monitor mode, and compatible USB Wi-Fi chipsets (packet injection support)
- [ ] Practice **WEP, WPA/WPA2-PSK, and PMKID auditing** on your own test AP: capture a 4-way EAPOL handshake or clientless PMKID (`hcxdumptool`) and crack test passphrases with `aircrack-ng` or `hashcat` (`-m 22000`)
- [ ] Understand **WPS risks & passive mapping**: WPS PIN / Pixie Dust flaws (`reaver`, `bully`) and passive Wi-Fi logging (`Kismet`, `WiGLE`)
- [ ] Perform **passive IoT/hardware recon**: look up hardware internals, PCB photos, and operating frequencies for devices you own using [FCC ID Search](https://www.fcc.gov/oet/ea/fccid) before opening a single screw

**Done When:** Using your own isolated test router and a spare client device, you can switch a compatible adapter into monitor mode, capture a WPA2 4-way handshake cleanly, convert it to `.hc22000`, and crack a lab test password with `hashcat`.

### Phase 2: Intermediate — Evil Twin, WPA3, Bluetooth/BLE, and Firmware Analysis

In Phase 2, you audit enterprise wireless authentication, Bluetooth Low Energy (BLE) devices, and extract real embedded Linux filesystems from vendor firmware images.

- [ ] Understand **Rogue AP & Evil Twin attacks** (authorized engagements/labs only): captive portals (`Wifiphisher`) and Enterprise RADIUS impersonation (`hostapd-wpe`, `eaphammer`) targeting `PEAP`/`MSCHAPv2` when client devices skip certificate validation
- [ ] Study **WPA3-SAE security**: Dragonblood downgrade risks in WPA2/WPA3 transition mode, timing side-channels, and why enforcing pure WPA3 + strong passphrases matters
- [ ] Audit **Bluetooth Classic & BLE** on devices you own: passive/active scanning (`bluetoothctl`, `hcitool`), enumerating GATT services and characteristics (`gatttool`, `bettercap`), sniffing connections (`BtleJack`, `Ubertooth`), and testing replay/unauthenticated writes
- [ ] Extract and analyze **embedded firmware**: download a vendor `.bin` update for a lab router, unpack its filesystem (`binwalk`, `unsquashfs`, `jefferson`), hunt for hardcoded credentials/private keys (`grep` or `EMBA`), and emulate extracted ARM/MIPS binaries with `QEMU`

**Done When:** You can download a sample router firmware image, extract its SquashFS filesystem with `binwalk`, locate hardcoded scripts or web binaries, and emulate one binary locally using `qemu-arm-static` or `qemu-mips-static`.

### Phase 3: Advanced — RF/SDR, Hardware Buses (UART/JTAG/SPI), and ICS/OT

In Phase 3, you step down to radio waveforms, physical PCB serial/flash interfaces, and industrial control protocols in dedicated lab setups.

- [ ] Explore **Software-Defined Radio (SDR)**: capture and demodulate sub-GHz ISM signals (433MHz / 868MHz / 915MHz) from your own key fobs/weather sensors using RTL-SDR or HackRF One, `gqrx`, `rtl_433`, and `Universal Radio Hacker (URH)`
- [ ] Interface with **Hardware Debug Buses** safely (always verify voltage—3.3V vs. 5V—with a multimeter first!):
  - **UART:** Identify `GND`/`TX`/`RX` pins and connect a USB-to-TTL adapter (`screen`/`minicom` at 115200/9600 baud) to inspect boot logs or `U-Boot` / root shells
  - **SPI / I2C / NAND Flash:** Dump flash chips (`flashrom`, SOIC-8 clips, Bus Pirate, FT232H) when firmware images aren't publicly downloadable
  - **JTAG / SWD:** Discover debug pinouts (`JTAGulator`), halt CPUs, dump RAM, and attach `OpenOCD` + `GDB`
- [ ] Learn **ICS / OT & SCADA protocol basics** in virtualized labs ONLY: inspect Modbus TCP (502), S7comm (102), DNP3, BACnet, and EtherNet/IP safely (`s7scan`, `plcscan`, `pymodbus`)

**Done When:** On a cheap sacrificial lab router or microcontroller, you can identify UART pins with a multimeter, read the boot console over USB-TTL, or capture and decode a 433MHz sensor signal in `URH` / `rtl_433`.

### Phase 4: Professional — Full Product Security Assessments

A product is a device, an app, a cloud service, and an update system. Test all four.

- [ ] Threat model the **whole product**: device, radio, mobile app, cloud API, updates, factory, and end of life
- [ ] Review **secure boot, signed updates, and key storage**, and check whether one device's key opens every device
- [ ] Learn the **rules** that apply, such as ETSI EN 303 645 and the EU Cyber Resilience Act, and how to report a flaw to a hardware vendor

**Portfolio Project:** Buy a cheap device you own and publish an assessment: photos, firmware analysis, network traffic, threat model, and advice. Report unfixed issues to the vendor before you publish.

**Done When:** You can explain which single weakness puts all devices of that model at risk, and what the vendor should change in the next version.

---

## How to Do It (Hands-On Methodology & Practice)

Wireless and hardware testing requires patience and physical safety:

1. **Build an isolated test bench:** Use a spare router disconnected from your home/work internet, set up a sacrificial SSID (e.g., `LAB-TEST-ONLY`), and verify the exact BSSID before running any capture or deauth command.
2. **Read hardware specs before touching a soldering iron:** Check the FCC ID first—it often gives you high-res internal board photos and chip model numbers without risking damage.
3. **Never connect an unknown pin without measuring voltage first:** Putting 5V onto a 3.3V UART pin or shorting `VCC` to `GND` permanently fries test boards.
4. **Analyze firmware offline first:** 80% of IoT security bugs are found statically inside unpacked `/etc`, `/www`, and `/usr/sbin` directories before you ever touch hardware probes.

### Practical Command Playbook

```bash
# 1. Enable monitor mode & capture a WPA2 handshake on YOUR lab AP (replace BSSID & channel)
sudo airmon-ng check kill
sudo airmon-ng start wlan0
sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w lab_capture wlan0mon
sudo aireplay-ng -0 5 -a AA:BB:CC:DD:EE:FF wlan0mon

# 2. Crack lab WPA2 handshake with aircrack-ng or hashcat
aircrack-ng -w /usr/share/wordlists/rockyou.txt lab_capture-01.cap
hcxpcapngtool -o hash.hc22000 lab_capture-01.cap
hashcat -m 22000 hash.hc22000 /usr/share/wordlists/rockyou.txt

# 3. Extract and inspect an IoT firmware image
binwalk -e firmware.bin
grep -rIlE "BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY|passw(or)?d" _firmware.bin.extracted/squashfs-root/

# 4. Emulate an extracted ARM web binary locally with QEMU user-mode
qemu-arm-static -L ./squashfs-root ./squashfs-root/usr/sbin/httpd

# 5. Inspect BLE GATT services on an owned test device
sudo hcitool lescan
gatttool -b AA:BB:CC:DD:EE:FF --primary
gatttool -b AA:BB:CC:DD:EE:FF --characteristics
```

### Mapped TryHackMe Labs

- [Wi-Fi Hacking 101](https://tryhackme.com/room/wifihacking101)
- [Intro to IoT Pentesting](https://tryhackme.com/room/iotintro)
- [Firmware / Reverse Firmware (rfirmware)](https://tryhackme.com/room/rfirmware)
- [Attacking ICS Plant #1](https://tryhackme.com/room/attackingics1)
- [Attacking ICS Plant #2](https://tryhackme.com/room/attackingics2)
- [Printer Hacking 101](https://tryhackme.com/room/printerhacking101)

---

## How NOT to Do It (Mistakes, Traps & Legal Rules)

- **NEVER send deauthentication frames, Evil Twin portals, or RF transmissions against neighbors' Wi-Fi or public networks:** Wi-Fi jamming/deauth and unauthorized RF interference violate both computer crime laws and telecommunications regulations (such as FCC rules). Test strictly on your own BSSID or inside an authorized engagement.
- **NEVER probe or interact with live ICS/OT or medical devices found on Shodan:** Industrial PLCs, water valves, power relays, and medical devices have zero tolerance for malformed packets—even a basic port scan can crash a PLC and cause physical safety hazards or outages. Use virtual ICS labs only.
- **Don't transmit on restricted radio frequencies with an SDR:** Receiving with an RTL-SDR is passive; transmitting with a HackRF without a license or RF shielding/Faraday cage can interfere with emergency, aviation, or cellular bands.
- **Don't skip checking BSSID and channel filters in `aireplay-ng`:** Running deauth without locking the exact target BSSID and channel can disrupt nearby networks you have no permission to touch.
- **Don't wire UART `VCC` by accident:** USB-to-TTL serial debugging only needs `GND`, `TX`, and `RX` when the target board is already powered by its own adapter.

---

## Free Tools & Resources

- **Wi-Fi Auditing:** [Aircrack-ng](https://www.aircrack-ng.org/), [Kismet](https://www.kismetwireless.net/), [hcxdumptool / hcxtools](https://github.com/ZerBea/hcxdumptool), [Reaver](https://github.com/t6x/reaver-wps-fork-t6x), [Fern Wifi Cracker](https://github.com/savio-code/fern-wifi-cracker), [Wifiphisher](https://wifiphisher.org/), [WiGLE](https://wigle.net/)
- **BLE & RF / SDR:** [BetterCAP](https://www.bettercap.org/), [BtleJack](https://github.com/virtualabs/btlejack), [BlueMaho](https://github.com/zenware/bluemaho), [Universal Radio Hacker (URH)](https://github.com/jopohl/urh), [rtl_433](https://github.com/merbanan/rtl_433), [gqrx](https://gqrx.dk/)
- **Firmware & Hardware:** [FCC ID Search](https://www.fcc.gov/oet/ea/fccid), [binwalk](https://github.com/ReFirmLabs/binwalk), [EMBA](https://github.com/e-m-b-a/emba), [flashrom](https://www.flashrom.org/), [OpenOCD](https://openocd.org/), [IoTSeeker](https://github.com/rapid7/IoTSeeker)
- **OT / ICS (Lab Reference):** [s7scan](https://github.com/klsecservices/s7scan), [plcscan](https://code.google.com/archive/p/plcscan/), [Redpoint](https://github.com/digitalbond/Redpoint), [Kamerka-GUI](https://github.com/woj-ciech/Kamerka-GUI)

---

## How to Proceed Next

- **Reverse & Exploit Extracted Binaries:** Move to [Exploit Development and Binary Exploitation](Exploit-Dev-and-Binary-Exploitation.md) to hunt memory corruption bugs inside extracted MIPS/ARM firmware binaries.
- **Crack Captured Handshakes Efficiently:** Learn mask/rule optimization in [Password Cracking and Credential Attacks](Password-Cracking-and-Credential-Attacks.md).
- **Explore Mobile Hardware & Radios:** Read the [Android Hacking Guide](../Android%20Hacking/README.md) for Radio Interface Layer (RIL) and mobile hardware/rooting topics.
- **Cross-Links:** [Offensive Security Index](README.md) · [Reconnaissance and Footprinting](Reconnaissance-and-Footprinting.md) · [OSINT Roadmap](../OSINT%20Roadmap/README.md) · [TryHackMe Rooms Roadmap](../TryHackMe%20RoadMap/README.md)
