# Cybersecurity: everything to learn

The full list for the [Cybersecurity page](../fields/cybersecurity.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: know the machine

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Hardware and connections | Learn | What you are protecting | computer hardware components; connection types: NFC, Bluetooth, WiFi, infrared; OS-independent troubleshooting; office suites: MS Office Suite, Google Suite, iCloud |
| Operating systems | Learn | Linux and Windows. MacOS if you have one | installation and configuration; versions and differences; GUI and CLI; permissions; installing software; CRUD on files; troubleshooting; common commands |
| Networking basics | Learn | Most of security happens here | OSI model; common protocols; common ports; IP; public vs private addresses; localhost; loopback; CIDR; subnet mask; default gateway; subnetting |
| Network parts | Learn | Read a network diagram | VLAN; DMZ; ARP; VM; DHCP; DNS; NAT; router; switch; VPN; NTP; IPAM; MAN; LAN; WAN; WLAN; star, ring, mesh and bus topologies; NAS and SAN |
| Virtual machines | Learn | A safe place to break things | VMWare; VirtualBox; esxi; proxmox; hypervisor; VM; GuestOS; HostOS |
| A language | Learn | Python first, then the shell | Python; Bash; PowerShell; JavaScript; Go; C++ |

## Ring 2: think in security

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Core ideas | Learn | The words behind every decision | CIA triad; risk; defense in depth; zero trust; isolation; authentication vs authorization; MFA and 2FA; false and true positives and negatives; blue, red and purple teams; compliance and auditors; runbooks; backups and resiliency; perimeter vs DMZ vs segmentation |
| Cryptography | Learn | Use it, never invent it | hashing; salting; key exchange; private vs public keys; PKI; certificates; obfuscation; handshakes |
| Secure protocols | Learn | The safe version of each | SSH; RDP; FTP vs SFTP; HTTP / HTTPS; SSL vs TLS; IPSEC; DNSSEC; LDAPS; SRTP; S/MIME |
| Logging in | Learn | How organisations check who you are | Kerberos; RADIUS; LDAP; SSO; certificates; local auth |
| Network tools | Learn | Only on machines you own or may test | nmap; ping; dig; nslookup; netstat; ipconfig; route; tracert; arp; tcpdump; iptables; packet sniffers; port scanners; protocol analyzers; troubleshooting tools |
| Capture the flag | Learn | Legal practice | picoCTF; TryHackMe; HackTheBox; VulnHub; SANS Holiday Hack Challenge |

## Ring 1: how attacks work

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Tricking people | Learn | The usual way in | social engineering; phishing; vishing; whaling; smishing; spam vs spim; shoulder surfing; tailgating; dumpster diving; impersonation; reconnaissance; watering hole; drive by; typo squatting |
| Network attacks | Learn | Know them so you can spot them | DoS vs DDoS; MITM; ARP poisoning; evil twin; rogue access point; deauth; VLAN hopping; DNS poisoning; spoofing; replay |
| Web and app attacks | Learn | Start with the OWASP Top 10 | web based attacks; SQL injection; XSS; CSRF; directory traversal; buffer overflow; memory leak; brute force vs password spray; pass the hash; zero day; privilege escalation |
| Malware and threats | Learn | Who, and with what | how malware works, and types; known vs unknown; APT; threat classification; attack types and differences |
| Attacker's map | Learn | A shared language for attacks | ATT&CK; Cyber Kill Chain; Diamond Model |
| Hacking tools | Later | Only with written permission | common tools; exploit frameworks; Kali Linux; ParrotOS; LOLBAS; GTFOBINS; WADCOMS; penetration testing rules of engagement; reverse engineering basics |

## Ring 0: defend something real

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Hardening | Learn | Close what you don't use | operating system hardening; port blocking; Group Policy; ACLs; patching; MAC-based and NAC-based control; sinkholes; jump server; endpoint security |
| Defence tools | Learn | What each box on the diagram does | antivirus; antimalware; EDR; DLP; firewall and next-gen firewall; host based firewall; HIPS; NIDS; NIPS; IDS and IPS; sandboxing; honeypots; SIEM; SOAR |
| Wireless | Learn | Pick the newest your devices support | WPA3 vs WPA2 vs WPA vs WEP; WPS; EAP vs PEAP |
| Logs | Learn | Find them, read them | event logs; syslogs; netflow; packet captures; firewall logs |
| Incident response | Learn | Decide before it happens | preparation; identification; containment; eradication; recovery; lessons learned |
| Investigation | Later | What happened, and who did it | forensics; threat intel and OSINT; threat hunting; vulnerability management; dig, nmap, ping, arp, cat, dd, tail, head, grep, hping, curl, nslookup, tracert, ipconfig; Wireshark; winhex; autopsy; memdump; FTK Imager |
| Checking a file or link | Learn | Never upload private files to these | VirusTotal; urlscan; any.run; Joe Sandbox; urlvoid; WHOIS |
| Standards | Later | What auditors ask for | ISO; NIST; RMF; CIS; CSF |
| Explaining it | Learn | Half the job | stakeholders; HR; legal; compliance; management |
| Cloud | Later | Same ideas, someone else's building | cloud services; security in the cloud; cloud vs on-premises; SaaS; PaaS; IaaS; private, public and hybrid; AWS; Azure; GCP; Infrastructure as Code; serverless; deployment flow; storage: S3, Dropbox, Box, OneDrive, Google Drive, iCloud |
| Certificates, first | Later | Security+ is a common first one | CompTIA A+; CompTIA Linux+; CompTIA Network+; CompTIA Security+; CCNA |
| Certificates, advanced | Later | After you have the job | OSCP; CISSP; CISA; CISM; CEH; GIAC; GSEC; GPEN; GWAPT; CREST |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| AI security | Learn | The most reported skills need in ISC2's 2026 study, at 41% | prompt injection; securing AI agents; MITRE ATLAS; AI-made phishing and deepfakes | [isc2.org](https://www.isc2.org/Insights/2026/12/5-takeaways-from-the-2026-isc2-cybersecurity-workforce-study) | 0 |
| Cloud access rules | Learn | Cloud security came second, at 31% | IAM; least privilege; misconfiguration; shared responsibility | [isc2.org](https://www.isc2.org/Insights/2026/12/5-takeaways-from-the-2026-isc2-cybersecurity-workforce-study) | 1 |
| Supply chain | Learn | Attack the library, reach everyone who uses it | dependencies; SBOM; signed builds | [owasp.org](https://owasp.org/Top10/2025/) | 1 |
| Passkeys | Learn | A login that phishing can't easily copy | passkeys; FIDO2 | [fidoalliance.org](https://fidoalliance.org/passkeys/) | 2 |
| Threat modeling | Learn | Think it through before it is built | STRIDE; trust boundaries | [owasp.org](https://owasp.org/www-community/Threat_Modeling) | 2 |
| Ransomware | Learn | Why backups are in this list twice | how it spreads; offline backups; recovery drills | [cisa.gov](https://www.cisa.gov/stopransomware/ransomware-guide) | 1 |
| Writing detections | Later | Turning a log into an alert | detection engineering; Sigma rules | [sigmahq.io](https://sigmahq.io/docs/guide/about.html) | 0 |
| Containers and Kubernetes | Later | Where many apps now run | image scanning; container isolation | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html) | 0 |
| Post-quantum cryptography | Later | NIST has published the first standards. Know that it is coming | FIPS 203, 204 and 205 | [nist.gov](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) | 0 |
| Low-level languages | Later | You asked for these, and the roadmap only names C++ | C; assembly; Rust; memory safety; Ghidra | [cisa.gov](https://www.cisa.gov/resources-tools/resources/memory-safe-languages-reducing-vulnerabilities-modern-software-development) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh cyber-security roadmap](https://roadmap.sh/cyber-security), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
