# Internet

A network of networks, held together by agreements.

## What it is

The internet is millions of networks that agreed to pass each other’s messages on. What you send is cut into small packets, and each packet finds its way from one router to the next. The web is only one thing that uses it. Mail, games and video calls do too.

**Good for:** Every app that talks to another computer. Knowing the steps helps most when something is slow or broken.

**Not for:** The web isn’t the internet, and Wi-Fi isn’t either. Wi-Fi is the last few metres.

## How it works

- **Find the address.** Your computer asks DNS which number belongs to the name you typed.
- **Say hello.** The two computers agree to talk, and agree on a secret code so nobody in between can read along.
- **Ask.** Your browser sends a short text: please give me this page.
- **Cut it up.** The answer is split into packets. Each carries an address and a piece of the page, and they can take different routes.
- **Put it together.** Your computer sorts the packets, asks again for missing ones, and draws the page.

## Path

### Ring 3: Follow one page

Project: A drawing of what happens after you press Enter

| Stop | Verdict | Why |
|---|---|---|
| [How it fits together](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) | Learn | Computers, routers and cables |
| [Packets](https://developer.mozilla.org/en-US/docs/Glossary/Packet) | Learn | Why everything is cut up |
| [Domain names](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name) | Learn | Names for people, numbers for machines |
| [The cables](https://www.submarinecablemap.com/) | Learn | See where they really are |

### Ring 2: Learn the agreements

Project: Read the requests of a site you like, in your browser’s tools

| Stop | Verdict | Why |
|---|---|---|
| [DNS](https://howdns.works/) | Learn | A comic about finding an address |
| [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) | Learn | How a browser asks |
| [HTTPS](https://howhttps.works/) | Learn | A comic about keeping it private |

### Ring 1: Take part

Project: A chat program between two computers

| Stop | Verdict | Why |
|---|---|---|
| [Sockets](https://beej.us/guide/bgnet/) | Learn | Your own program on the network |
| [Play with DNS](https://messwithdns.net/) | Learn | Break it safely, on a test domain |
| [Look at real packets](https://www.wireshark.org/docs/wsug_html_chunked/) | Learn | See what your computer says all day |

### Ring 0: Understand the hard parts

Project: Your own DNS lookup, written from scratch

| Stop | Verdict | Why |
|---|---|---|
| [Write a DNS lookup](https://implement-dns.wizardzines.com/) | Learn | A weekend, and it stops being magic |
| [Why it’s slow](https://hpbn.co/) | Learn | Distance, waiting and what helps |
| [The real rule book](https://datatracker.ietf.org/doc/html/rfc9293) | Later | TCP, as the engineers wrote it |

## What AI gets wrong

- The lock in your browser says nobody can read along. It doesn’t say the site is honest ([source](https://howhttps.works/)).
- “localhost” means “this computer”. If AI puts it in a link for other people, it will only work for you ([source](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)).

Ask today: I type an address and press Enter. Ask me what happens next, one step at a time, and only help when I’m stuck.

## Good to know

- About half of the people using Google reach it over IPv6, the newer kind of address. ([source](https://en.wikipedia.org/wiki/IPv6))

## Free courses

- [Computer Networking, Kurose and Ross](https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm). Free lectures from the authors of the well-known textbook
- [Networking Basics, Cisco](https://www.netacad.com/courses/networking-basics). Calm, with practice. Needs a free account
- [How does the internet work?, freeCodeCamp](https://www.youtube.com/watch?v=zN8YNNHcaZc). Under two hours. Good first evening

## Paid courses


## Books

- [Beej’s Guide to Network Programming](https://beej.us/guide/bgnet/). Funny, and you build something. Free
- [High Performance Browser Networking, Ilya Grigorik](https://hpbn.co/). Why pages are slow. Free online. Free
- [An Introduction to Computer Networks, Peter Dordal](https://intronetworks.cs.luc.edu/). A complete textbook. Free

## YouTube

- [How the Internet Works in 5 Minutes](https://www.youtube.com/watch?v=7_LPdttKXPc), Aaron. The whole trip, short and animated
- [How does the internet work? (Full Course)](https://www.youtube.com/watch?v=zN8YNNHcaZc), freeCodeCamp.org. The same story, with time for questions
- [How a DNS Server (Domain Name System) works.](https://www.youtube.com/watch?v=mpQZVYPuDGU), PowerCert Animated Videos. What DNS does, animated
- [Sending digital information over a wire | Networking tutorial (1 of 13)](https://www.youtube.com/watch?v=XaGXPObx2Gs), Ben Eater. How a wire carries a message. First of 13
- [How The Internet Travels Across Oceans](https://www.youtube.com/watch?v=yd1JhZzoS6A), VISION. The cables under the sea

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [alex/what-happens-when](https://github.com/alex/what-happens-when) | What happens when you press Enter, in full detail | 44k |
| [vasanthk/how-web-works](https://github.com/vasanthk/how-web-works) | A shorter version of the same story. Not updated since 2023 | 17k |
| [curl/curl](https://github.com/curl/curl) | Ask for a page without a browser | 44k |

## History

| Year | What happened | Source |
|---|---|---|
| 1969 | ARPANET connects the first computers | [Wikipedia](https://en.wikipedia.org/wiki/ARPANET) |
| 1983 | Everyone switches to TCP/IP on 1 January | [Wikipedia](https://en.wikipedia.org/wiki/Internet_protocol_suite) |
| 1983 | DNS replaces one long list of names | [Wikipedia](https://en.wikipedia.org/wiki/Domain_Name_System) |
| 1991 | The World Wide Web opens to the public | [Wikipedia](https://en.wikipedia.org/wiki/World_Wide_Web) |
| 1994 | Netscape makes HTTPS, so shopping can be private | [Wikipedia](https://en.wikipedia.org/wiki/HTTPS) |
| 2016 | Let’s Encrypt makes that protection free for every site | [Wikipedia](https://en.wikipedia.org/wiki/Let%27s_Encrypt) |
| 2022 | HTTP/3 becomes a standard, built for phones on the move | [Wikipedia](https://en.wikipedia.org/wiki/HTTP/3) |

## Sources

- [How the internet works, MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work). Start here
- [TCP](https://datatracker.ietf.org/doc/html/rfc9293). The current standard
- [IP](https://datatracker.ietf.org/doc/html/rfc791). The original, from 1981
