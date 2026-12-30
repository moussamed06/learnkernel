# Networking

How the machines in your room, your office and a data centre talk.

## What it is

The internet page follows one message around the world. This one looks at the part you can touch: addresses, routers, ports and firewalls. You need it when a phone can’t find the printer, a server can’t reach its database, or a door is open that should be shut.

**Good for:** Setting up servers and cloud projects, security work, and answering “why can’t it connect?”.

**Not for:** To build a website you only need the basics: address, port, and what “localhost” means.

## How it works

- **Every device has an address.** At home it often starts with 192.168. Your router hands it out.
- **Near or far?.** The mask tells your computer which addresses are in the same network. Those it can talk to directly.
- **Far goes to the router.** Everything else is handed to the router, which passes it on.
- **One address for the whole house.** The router swaps your private address for its public one, and remembers who asked. That’s called NAT.
- **Doors have numbers.** One computer can run many services. The port says which: 443 for a secure website, 22 for SSH.

## Path

### Ring 3: Know your own network

Project: A drawing of your home, with every address

| Stop | Verdict | Why |
|---|---|---|
| [IP addresses](https://developer.mozilla.org/en-US/docs/Glossary/IP_Address) | Learn | What the numbers mean |
| [Routers](https://developer.mozilla.org/en-US/docs/Glossary/Router) | Learn | The box that joins networks |
| [Ports](https://developer.mozilla.org/en-US/docs/Glossary/Port) | Learn | Doors with numbers |
| [Who hands out addresses](https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top) | Learn | DHCP, in plain words |

### Ring 2: Follow a packet

Project: Capture your own computer asking for a page

| Stop | Verdict | Why |
|---|---|---|
| [How packets travel](https://www.practicalnetworking.net/series/packet-traveling/packet-traveling/) | Learn | The best series on this, free |
| [TCP](https://developer.mozilla.org/en-US/docs/Glossary/TCP) | Learn | Everything arrives, in order |
| [UDP](https://developer.mozilla.org/en-US/docs/Glossary/UDP) | Learn | Quick, and nobody checks |
| [Wireshark](https://www.wireshark.org/docs/wsug_html_chunked/) | Learn | See it with your own eyes |

### Ring 1: Build one

Project: A small network in a simulator, with two parts that can’t see each other

| Stop | Verdict | Why |
|---|---|---|
| [Subnets](https://www.practicalnetworking.net/stand-alone/subnetting-mastery/) | Learn | Cutting a network into pieces |
| [Firewalls](https://documentation.ubuntu.com/server/how-to/security/firewalls/) | Learn | Which doors are open, and for whom |
| [Packet Tracer](https://www.netacad.com/cisco-packet-tracer) | Learn | Cisco’s free simulator |

### Ring 0: Understand the hard parts

Project: A connection between two computers behind two routers

| Stop | Verdict | Why |
|---|---|---|
| [Getting through NAT](https://tailscale.com/blog/how-nat-traversal-works) | Learn | A long, wonderful read |
| [Speed and distance](https://hpbn.co/) | Learn | Why near is fast |
| [Nmap](https://nmap.org/book/man.html) | Later | See open doors. Only on your own network |

## What AI gets wrong

- AI often suggests switching off the firewall to “test”. Open the one port you need instead, and close it when you’re done ([source](https://documentation.ubuntu.com/server/how-to/security/firewalls/)).
- “0.0.0.0” isn’t the same as “localhost”. It means the program listens on every network, so others may reach it ([source](https://developer.mozilla.org/en-US/docs/Glossary/IP_Address)).

Ask today: I can’t connect from A to B. Ask me one question at a time, starting with the cable, and explain what each answer rules out.

## Good to know

- Three ranges of addresses are kept for private networks. That’s why your home and your friend’s home can both have 192.168.1.1. ([source](https://datatracker.ietf.org/doc/html/rfc1918))

## Free courses

- [Networking Basics, Cisco](https://www.netacad.com/courses/networking-basics). Good start. Needs a free account
- [Packet Traveling, Practical Networking](https://www.practicalnetworking.net/series/packet-traveling/packet-traveling/). Clear drawings, no account
- [Computer Networking, Kurose and Ross](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm). Free lectures from the authors of the textbook

## Paid courses


## Books

- [Networking! ACK!, Julia Evans](https://jvns.ca/networking-zine.pdf). A short, funny drawn booklet. Free
- [Beej’s Guide to Network Concepts](https://beej.us/guide/bgnet0/). With small projects in Python. Free
- [An Introduction to Computer Networks, Peter Dordal](https://intronetworks.cs.luc.edu/). Deep, complete and free. Free

## YouTube

- [Computer Networks: Crash Course Computer Science #28](https://www.youtube.com/watch?v=3QhU9jd03a0), CrashCourse. Twelve minutes, the whole picture
- [Subnet Mask - Explained](https://www.youtube.com/watch?v=s_Ntt6eTn94), PowerCert Animated Videos. What the mask is for, animated
- [Network Ports Explained](https://www.youtube.com/watch?v=g2fT-g9PX9o), PowerCert Animated Videos. Ports, animated
- [TCP vs UDP Comparison](https://www.youtube.com/watch?v=uwoD5YsGACg), PowerCert Animated Videos. TCP and UDP side by side
- [OSI Model Explained | OSI Animation | Open System Interconnection Model | OSI 7 layers | TechTerms](https://www.youtube.com/watch?v=vv4y_uOneC0), TechTerms. The seven layers, if someone asks you about them

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [nmap/nmap](https://github.com/nmap/nmap) | Finds devices and open ports | 14k |
| [mitmproxy/mitmproxy](https://github.com/mitmproxy/mitmproxy) | Look inside your own app’s requests | 48k |
| [leandromoreira/linux-network-performance-parameters](https://github.com/leandromoreira/linux-network-performance-parameters) | Where packets wait inside Linux. For later | 5.8k |

## History

| Year | What happened | Source |
|---|---|---|
| 1971 | ALOHAnet sends data by radio between islands of Hawaii | [Wikipedia](https://en.wikipedia.org/wiki/ALOHAnet) |
| 1973 | Ethernet is invented at Xerox | [Wikipedia](https://en.wikipedia.org/wiki/Ethernet) |
| 1984 | The OSI model gives everyone the same seven words | [Wikipedia](https://en.wikipedia.org/wiki/OSI_model) |
| 1994 | NAT, meant as a “short-term solution”, is still everywhere | [Wikipedia](https://en.wikipedia.org/wiki/Network_address_translation) |
| 1997 | Wi-Fi’s first standard | [Wikipedia](https://en.wikipedia.org/wiki/Wi-Fi) |
| 2020 | WireGuard, a small and modern VPN, joins Linux | [Wikipedia](https://en.wikipedia.org/wiki/WireGuard) |

## Sources

- [Private addresses](https://datatracker.ietf.org/doc/html/rfc1918). The document behind 192.168
- [The list of ports](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml). Official, and very long
- [UDP](https://datatracker.ietf.org/doc/html/rfc768). Three pages. A good first RFC to read
