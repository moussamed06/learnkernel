# Virtual machines

A computer made of software, running inside another one.

## What it is

A virtual machine is a whole pretend computer: its own disk, its own memory, its own system. The program that runs it is called a hypervisor. A container is the lighter cousin. It keeps an app and its files apart, but shares the system of the machine it runs on.

**Good for:** Trying another system without risk, renting servers, testing, and running things that must not touch each other.

**Not for:** If you only want your app to run the same everywhere, a container is lighter and starts quicker.

## How it works

- **One real machine.** It has a fixed amount of memory, disk and processor time.
- **The hypervisor divides it.** It gives each guest a share, and makes each believe it’s alone.
- **Every guest brings its own system.** Linux next to Windows, on one machine. That costs space and time to start.
- **Containers skip that part.** They share the system’s core, called the kernel, and bring only the app.
- **Throw it away.** Broke something? Go back to a snapshot. That’s the best reason to learn on one.

## Path

### Ring 3: Start one

Project: Ubuntu inside your own computer, and a snapshot

| Stop | Verdict | Why |
|---|---|---|
| [What a virtual machine is](https://www.redhat.com/en/topics/virtualization/what-is-a-virtual-machine) | Learn | Host, guest, hypervisor |
| [VirtualBox](https://www.virtualbox.org/manual/) | Learn | Free, for Windows, Mac and Linux |
| [UTM](https://mac.getutm.app/) | Learn | A good choice on a new Mac |
| [WSL](https://learn.microsoft.com/en-us/windows/wsl/about) | Learn | Linux inside Windows, with no setup |

### Ring 2: Make it repeatable

Project: One command that builds the same machine again

| Stop | Verdict | Why |
|---|---|---|
| [Multipass](https://documentation.ubuntu.com/multipass/latest/tutorial/) | Learn | A fresh Ubuntu in one line |
| [Vagrant](https://developer.hashicorp.com/vagrant/tutorials/getting-started) | Learn | A file that describes a machine |

### Ring 1: Compare with containers

Project: One small app, both ways, with sizes and start times

| Stop | Verdict | Why |
|---|---|---|
| [What a container is](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) | Learn | Short and clear |
| [Containers and VMs](https://www.redhat.com/en/topics/containers/containers-vs-vms) | Learn | When to use which |
| [How safe is a container?](https://docs.docker.com/engine/security/) | Learn | What it shares, and what follows |

### Ring 0: Look inside

Project: A pretend computer of your own, in about 250 lines

| Stop | Verdict | Why |
|---|---|---|
| [Write your own](https://www.jmeiners.com/lc3-vm/) | Learn | A small one, in C |
| [Talk to KVM](https://lwn.net/Articles/658511/) | Learn | The real thing in Linux |
| [The Java Virtual Machine](https://docs.oracle.com/javase/specs/jvms/se25/html/index.html) | Later | A pretend processor for one language |

## What AI gets wrong

- “A container is a small virtual machine” is a handy picture, and wrong where it matters. Containers share the kernel, so the wall between them is thinner ([source](https://docs.docker.com/engine/security/)).
- On a Mac with an Apple chip, many older guides don’t work, because they expect an Intel processor. Tell AI which chip you have ([source](https://mac.getutm.app/)).

Ask today: I want to run this program safely. Should I use a virtual machine or a container? Ask me three questions before you answer.

## Good to know

- Firecracker, the small hypervisor from Amazon, says it starts a virtual machine in under 125 milliseconds. ([source](https://firecracker-microvm.github.io/))

## Free courses

- [Docker’s own course](https://docs.docker.com/get-started/). Containers, step by step
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/). A loved free textbook. Read “Virtual Machine Monitors”
- [VirtualBox user guide](https://www.virtualbox.org/manual/). Read chapter 1, then try

## Paid courses


## Books

- [Learn Docker in a Month of Lunches, Elton Stoneman](https://www.manning.com/books/learn-docker-in-a-month-of-lunches-second-edition). One short lesson a day. Paid
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/). What an operating system really does. Free

## YouTube

- [Virtualization Explained](https://www.youtube.com/watch?v=UBVVq-xz5i0), PowerCert Animated Videos. The idea, animated
- [Virtual Machines vs Containers](https://www.youtube.com/watch?v=eyNBf1sqdBQ), PowerCert Animated Videos. Next to containers, animated
- [How to use VirtualBox - Tutorial for Beginners](https://www.youtube.com/watch?v=nvdnQX9UkMY), Kevin Stratvert. VirtualBox from the first click
- [100+ Docker Concepts you Need to Know](https://www.youtube.com/watch?v=rIrNIzy6U_g), Fireship. Docker’s words, all in eight minutes

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [canonical/multipass](https://github.com/canonical/multipass) | Ubuntu machines in one line | 9.5k |
| [qemu/qemu](https://github.com/qemu/qemu) | Pretends to be almost any processor | 14k |
| [firecracker-microvm/firecracker](https://github.com/firecracker-microvm/firecracker) | Tiny machines, from Amazon | 39k |
| [moby/moby](https://github.com/moby/moby) | The open project behind Docker | 73k |

## History

| Year | What happened | Source |
|---|---|---|
| 1967 | IBM’s CP lets many people each have “their own” computer | [Wikipedia](https://en.wikipedia.org/wiki/CP/CMS) |
| 1999 | VMware Workstation brings it to ordinary PCs | [Wikipedia](https://en.wikipedia.org/wiki/VMware_Workstation) |
| 2003 | Xen, a free hypervisor | [Wikipedia](https://en.wikipedia.org/wiki/Xen) |
| 2006 | Amazon rents out virtual machines by the hour | [Wikipedia](https://en.wikipedia.org/wiki/Amazon_Elastic_Compute_Cloud) |
| 2007 | KVM becomes part of Linux | [Wikipedia](https://en.wikipedia.org/wiki/Kernel-based_Virtual_Machine) |
| 2013 | Docker makes containers easy | [Wikipedia](https://en.wikipedia.org/wiki/Docker_%28software%29) |

## Sources

- [KVM in the Linux docs](https://www.kernel.org/doc/html/latest/virt/kvm/index.html). For the last ring
- [QEMU documentation](https://www.qemu.org/docs/master/). Large. Use the search
- [What a hypervisor is](https://www.redhat.com/en/topics/virtualization/what-is-a-hypervisor). The two kinds, short
