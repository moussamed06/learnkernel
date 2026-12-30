# Servers

A computer that waits for questions and answers them.

## What it is

A server is an ordinary computer with an unusual job: it’s always on, and it waits. When a request comes in, a program on it looks up or makes the answer and sends it back. The same word is used for that program. Often “the server” is a rented piece of a bigger machine in a data centre.

**Good for:** Everything that has to work while your own computer is off: websites, apps, mail, games, backups.

**Not for:** A simple website of files doesn’t need its own server. Static hosting is easier, and often free.

## How it works

- **Listen.** A program waits at a port, usually 443 for websites.
- **Take the request.** Someone asks for /menu. The server checks who asks, and what for.
- **Make the answer.** It reads a file, or asks your code, which may ask a database.
- **Send it back.** A number says how it went. 200 is fine, 404 is not found, 500 is our mistake.
- **Do it for many at once.** When one machine is too busy, a load balancer shares the visitors between several.

## Path

### Ring 3: Run one at home

Project: A page your phone can open from your computer

| Stop | Verdict | Why |
|---|---|---|
| [What a web server is](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server) | Learn | The machine and the program |
| [The server side](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction) | Learn | What happens there, and why |
| [The Linux command line](https://ubuntu.com/tutorials/command-line-for-beginners) | Learn | How you’ll talk to it |

### Ring 2: Rent one

Project: A small rented server that shows your page

| Stop | Verdict | Why |
|---|---|---|
| [First steps on a new server](https://www.digitalocean.com/community/tutorials/initial-server-setup-with-ubuntu) | Learn | Your own user, keys, firewall |
| [SSH](https://documentation.ubuntu.com/server/how-to/security/openssh-server/) | Learn | A safe way in |
| [nginx](https://nginx.org/en/docs/beginners_guide.html) | Learn | The program that answers |
| [HTTPS for free](https://letsencrypt.org/getting-started/) | Learn | With Let’s Encrypt |

### Ring 1: Keep it alive

Project: It restarts by itself, and tells you when it’s sick

| Stop | Verdict | Why |
|---|---|---|
| [Services](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html) | Learn | Start again after a crash |
| [Watching it](https://sre.google/sre-book/monitoring-distributed-systems/) | Learn | What to measure |
| [Linux in small steps](https://linuxjourney.com/) | Learn | Files, users, processes |

### Ring 0: Many visitors

Project: Two servers behind a load balancer, and one you switch off

| Stop | Verdict | Why |
|---|---|---|
| [Load balancing](https://samwho.dev/load-balancing/) | Learn | Animated, and beautiful |
| [Queues](https://samwho.dev/queueing/) | Learn | What to do when everybody comes at once |
| [How Google does it](https://sre.google/books/) | Later | Free books about running big systems |

## What AI gets wrong

- “Serverless” still runs on servers. Somebody else looks after them, and you pay for use ([source](https://en.wikipedia.org/wiki/AWS_Lambda)).
- AI often runs everything as root because it saves a step. Make a normal user first, and log in with a key ([source](https://www.digitalocean.com/community/tutorials/initial-server-setup-with-ubuntu)).

Ask today: My site shows error 502. Don’t give me commands yet. Ask me what I know about the path from the visitor to my program.

## Good to know

- The first web server had a note on it: “This machine is a server. Do not power it down!!” ([source](https://en.wikipedia.org/wiki/Web_server))

## Free courses

- [Linux Upskill Challenge](https://linuxupskillchallenge.org/). A month of small daily tasks on a real server
- [Ubuntu Server tutorial](https://documentation.ubuntu.com/server/tutorial/). From the makers. Runs in a virtual machine
- [NGINX for beginners, freeCodeCamp](https://www.youtube.com/watch?v=9t9Mp0BGnyI). Under an hour

## Paid courses


## Books

- [How Linux Works, Brian Ward](https://nostarch.com/howlinuxworks3). What’s going on inside, without fear. Paid
- [Site Reliability Engineering, Google](https://sre.google/books/). How to keep things running. For later. Free

## YouTube

- [What is a Server?  Servers vs Desktops Explained](https://www.youtube.com/watch?v=UjCDWCeHCzY), PowerCert Animated Videos. What makes a server different from your PC
- [NGINX Explained in 100 Seconds](https://www.youtube.com/watch?v=JKxlsvZXG7c), Fireship. nginx in two minutes
- [A Very Simple VPS Server Tutorial for Beginners](https://www.youtube.com/watch?v=YiwBkRukugw), Tony Teaches Tech. Your first rented server
- [What is a Load Balancer?](https://www.youtube.com/watch?v=sCR3SAVdyCc), IBM Technology. Why you’d have more than one

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [nginx/nginx](https://github.com/nginx/nginx) | The program itself | 35k |
| [caddyserver/caddy](https://github.com/caddyserver/caddy) | Like nginx, with HTTPS switched on by default | 81k |
| [imthenachoman/How-To-Secure-A-Linux-Server](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server) | A long, careful list | 32k |
| [awesome-selfhosted/awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) | What you could run on yours | 351k |

## History

| Year | What happened | Source |
|---|---|---|
| 1990 | The first web server runs at CERN, on a NeXT computer | [Wikipedia](https://en.wikipedia.org/wiki/Web_server) |
| 1995 | Apache is released | [Wikipedia](https://en.wikipedia.org/wiki/Apache_HTTP_Server) |
| 1995 | SSH makes it safe to work on a computer far away | [Wikipedia](https://en.wikipedia.org/wiki/Secure_Shell) |
| 2004 | nginx is released, made for many visitors at once | [Wikipedia](https://en.wikipedia.org/wiki/Nginx) |
| 2006 | Amazon rents out servers by the hour | [Wikipedia](https://en.wikipedia.org/wiki/Amazon_Elastic_Compute_Cloud) |
| 2014 | AWS Lambda: you bring a function, they bring the server | [Wikipedia](https://en.wikipedia.org/wiki/AWS_Lambda) |

## Sources

- [Ubuntu Server](https://documentation.ubuntu.com/server/). Good answers, kept up to date
- [nginx beginner’s guide](https://nginx.org/en/docs/beginners_guide.html). Short and official
- [Certbot](https://certbot.eff.org/). Exact steps for your system
