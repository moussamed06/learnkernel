# DevOps

You get software from a laptop to real users, and keep it running.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/devops.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Work in the Linux terminal and use Git | A script that backs up a folder |
| Ring 2 | Put one app online in a container | A small site on a cloud server, over HTTPS |
| Ring 1 | Test, build and release on every push | The same site, rebuilt from files by a pipeline |
| Ring 0 | See problems before users do | Dashboards, logs and one alert you trust |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Linux and Bash | Learn | 51.3% for Bash (languages) | Everything else sits on top |
| Git | Learn | - | Every change needs a history |
| Docker | Learn | 59.1% (cloud tools) | The same app on every machine |
| One cloud, such as AWS | Learn | 41.8% for AWS (cloud tools) | The ideas carry over to the others |
| GitHub Actions | Learn | - | The easiest pipeline to start with |
| Terraform | Learn | 18.3% (cloud tools) | Servers described in a file |
| Kubernetes | Later | 26.0% (cloud tools) | After Docker is easy. Small projects don't need it |
| Ansible | Later | 12.0% (cloud tools) | When you look after many machines |

## Languages

- [Bash](../languages/bash.md). First
- [Python](../languages/python.md). For anything longer than a page of Bash
- [Go](../languages/go.md). Later. Docker, Kubernetes and Terraform are written in it

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [moby/moby](https://github.com/moby/moby) | The project behind Docker | 73k | 2026-12-28 |
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes) | Runs containers on many machines | 128k | 2026-12-29 |
| [hashicorp/terraform](https://github.com/hashicorp/terraform) | Creates servers from files | 51k | 2026-12-29 |
| [opentofu/opentofu](https://github.com/opentofu/opentofu) | The community version of Terraform | 31k | 2026-12-28 |
| [ansible/ansible](https://github.com/ansible/ansible) | Sets up many machines the same way | 72k | 2026-12-23 |
| [prometheus/prometheus](https://github.com/prometheus/prometheus) | Collects measurements | 69k | 2026-12-29 |
| [grafana/grafana](https://github.com/grafana/grafana) | Shows them | 79k | 2026-12-29 |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd) | Deploys what the repository says | 25k | 2026-12-28 |

## Free courses

- [The Missing Semester, MIT](https://missing.csail.mit.edu/). Do this first
- [Linux Journey](https://labex.io/linuxjourney). Linux in small steps
- [Docker: Learn](https://docs.docker.com/learn/). Official
- [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/). Official, once Docker is easy
- [DevOps with Kubernetes, University of Helsinki](https://courses.mooc.fi/org/uh-cs/courses/devops-with-kubernetes-2026). A full university course

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [KodeKloud](https://kodekloud.com/) | Practice labs in the browser | $35/month or $228/year | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-ai-engineering-courses) |
| [Kubernetes Fundamentals, LFS258](https://training.linuxfoundation.org/training/kubernetes-fundamentals/) | From the Linux Foundation. Take it when you need the CKA exam | $299, or $625 with the exam | [training.linuxfoundation.org](https://training.linuxfoundation.org/training/kubernetes-fundamentals/) |

## YouTube

- [DevOps Engineering Course for Beginners](https://www.youtube.com/watch?v=j5Zsa_eOXeY), freeCodeCamp.org. What the job is
- [Docker Tutorial for Beginners - A Full DevOps Course on How to Run Applications in Containers](https://www.youtube.com/watch?v=fqMOX6JJhGo), freeCodeCamp.org. Then Docker
- [GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI), TechWorld with Nana. Then a pipeline
- [Terraform Course - Automate your AWS cloud infrastructure](https://www.youtube.com/watch?v=SLB_c_ayRMo), freeCodeCamp.org. Then Terraform
- [Kubernetes Tutorial for Beginners [FULL COURSE in 4 Hours]](https://www.youtube.com/watch?v=X48VuDVv0do), TechWorld with Nana. Kubernetes last

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [milanm/DevOps-Roadmap](https://github.com/milanm/DevOps-Roadmap) | A path with resources, updated for 2026 | 21k | 2026-12-28 |
| [bregman-arie/devops-exercises](https://github.com/bregman-arie/devops-exercises) | Questions and exercises | 87k | 2025-12-27 |
| [MichaelCade/90DaysOfDevOps](https://github.com/MichaelCade/90DaysOfDevOps) | A daily study plan | 31k | 2026-06-24 |
| [kelseyhightower/kubernetes-the-hard-way](https://github.com/kelseyhightower/kubernetes-the-hard-way) | Kubernetes by hand, for later | 51k | 2025-04-10 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2009 | The first DevOpsDays conference, in Ghent | [wikipedia.org](https://en.wikipedia.org/wiki/DevOps) |
| 2011 | Jenkins is released | [wikipedia.org](https://en.wikipedia.org/wiki/Jenkins_%28software%29) |
| 2013 | Docker is released | [wikipedia.org](https://en.wikipedia.org/wiki/Docker_%28software%29) |
| 2014 | Kubernetes and Terraform have their first releases | [wikipedia.org](https://en.wikipedia.org/wiki/Kubernetes) |

## How it is adapting to AI

What the numbers say:

- 81% of teams in a Pulumi survey of 510 engineers let AI agents change production, most of them only with approval. Pulumi sells tools for this ([source](https://www.pulumi.com/state-of-agentic-infrastructure/)).
- 19% let agents do it alone ([source](https://www.pulumi.com/state-of-agentic-infrastructure/)).

Our view:

- **AI helps with:** writing pipeline files, explaining a failed build, reading long logs.
- **Still your job:** saying yes. A wrong command here takes the site down, so let AI propose and a person approve.

## Official sources

- [Site Reliability Engineering books, Google](https://sre.google/books/). Free to read
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Terraform tutorials](https://developer.hashicorp.com/terraform/tutorials)
- [DORA](https://dora.dev/). Research on what makes teams deliver well

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/devops.md).

[devops-beginner](https://roadmap.sh/devops-beginner), [devops](https://roadmap.sh/devops), [linux](https://roadmap.sh/linux), [docker](https://roadmap.sh/docker), [kubernetes](https://roadmap.sh/kubernetes), [aws](https://roadmap.sh/aws)
