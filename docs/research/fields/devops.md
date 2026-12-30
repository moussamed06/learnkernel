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
| [docker/compose](https://github.com/docker/compose) | Runs several containers from one file | 40k | 2026-12-28 |
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes) | Runs containers on many machines | 128k | 2026-12-29 |
| [helm/helm](https://github.com/helm/helm) | Installs apps on Kubernetes | 31k | 2026-12-25 |
| [opentofu/opentofu](https://github.com/opentofu/opentofu) | Community-run alternative to Terraform | 31k | 2026-12-28 |
| [hashicorp/terraform](https://github.com/hashicorp/terraform) | Creates servers from files | 51k | 2026-12-29 |
| [ansible/ansible](https://github.com/ansible/ansible) | Sets up many machines the same way | 72k | 2026-12-23 |
| [prometheus/prometheus](https://github.com/prometheus/prometheus) | Collects measurements | 69k | 2026-12-29 |
| [grafana/grafana](https://github.com/grafana/grafana) | Draws dashboards from your data | 79k | 2026-12-29 |
| [grafana/loki](https://github.com/grafana/loki) | Stores and searches logs | 30k | 2026-12-28 |
| [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) | Gathers data from apps in one place | 7.9k | 2026-12-29 |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd) | Deploys what the repository says | 25k | 2026-12-28 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Scans images, pin versions after its 2026 attack | 41k | 2026-12-29 |
| [sigstore/cosign](https://github.com/sigstore/cosign) | Signs images so others can check them | 6.6k | 2026-12-29 |

## Free courses

- [Linux Journey, LabEx](https://labex.io/linuxjourney). Start here with no experience needed
- [The Missing Semester, MIT](https://missing.csail.mit.edu/). Shell, Git and tools programmers need
- [Introduction to Linux LFS101, Linux Foundation](https://training.linuxfoundation.org/training/introduction-to-linux/). A full beginner course on Linux
- [Get started with Docker, Docker](https://docs.docker.com/get-started/introduction/). Official first steps with containers
- [DevOps with Docker, University of Helsinki](https://devopswithdocker.com/). Real exercises. The spring 2026 run has ended
- [Introduction to DevOps and SRE LFS162, Linux Foundation](https://training.linuxfoundation.org/training/introduction-to-devops-and-site-reliability-engineering-lfs162/). Explains the ideas behind the job
- [Introduction to DevOps, Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/introduction-to-devops/). Short module, uses Microsoft tools
- [Kubernetes Basics, Kubernetes](https://kubernetes.io/docs/tutorials/kubernetes-basics/). Official, once Docker feels easy
- [DevOps with Kubernetes, University of Helsinki](https://courses.mooc.fi/org/uh-cs/courses/devops-with-kubernetes-2026). A university course for later

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [KodeKloud Standard](https://kodekloud.com/pricing) | Practice labs in the browser | $35/month | [kodekloud.com](https://kodekloud.com/default-pricing) |
| [Linux System Administration Essentials LFS207, Linux Foundation](https://training.linuxfoundation.org/training/linux-system-administration-essentials-lfs207/) | Linux administration after the basics | $299 | [training.linuxfoundation.org](https://training.linuxfoundation.org/training/linux-system-administration-essentials-lfs207/) |
| [Kubernetes Fundamentals LFS258, Linux Foundation](https://training.linuxfoundation.org/training/kubernetes-fundamentals/) | Prepares for the CKA exam, take it later | $299 | [training.linuxfoundation.org](https://training.linuxfoundation.org/training/kubernetes-fundamentals/) |
| [DevOps Bootcamp, TechWorld with Nana](https://www.techworld-with-nana.com/devops-bootcamp) | Long guided path with projects | $1,795 plus VAT | [techworld-with-nana.com](https://www.techworld-with-nana.com/devops-bootcamp) |

## Books

- [The Linux Command Line, William Shotts](https://linuxcommand.org/tlcl.php). The terminal explained from zero. Free to read
- [Pro Git, Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2). Everything about Git, free online. Free to read
- [Site Reliability Engineering, Google](https://sre.google/books/). How Google keeps services running. Free to read
- [The Phoenix Project, Gene Kim and others](https://itrevolution.com/product/the-phoenix-project/). A story that shows why DevOps exists. Paid
- [The DevOps Handbook, Gene Kim and others](https://itrevolution.com/product/the-devops-handbook-second-edition/). How teams put the ideas into practice. Paid

## YouTube

- [What is DevOps? REALLY understand it | DevOps vs SRE](https://www.youtube.com/watch?v=0yWAtQ6wYNM), TechWorld with Nana. What the job is
- [Introduction to Linux – Full Course for Beginners](https://www.youtube.com/watch?v=sWbUDq4S6Y8), freeCodeCamp.org. Linux from zero
- [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk), freeCodeCamp.org. Git before anything gets automated
- [Docker Crash Course for Absolute Beginners (NEW)](https://www.youtube.com/watch?v=pg19Z8LL06w), TechWorld with Nana. Containers in one sitting
- [GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI), TechWorld with Nana. Your first pipeline
- [Terraform Course - Automate your AWS cloud infrastructure](https://www.youtube.com/watch?v=SLB_c_ayRMo), freeCodeCamp.org. Servers described in files
- [Ansible 101 - Episode 1 - Introduction to Ansible](https://www.youtube.com/watch?v=goclfp6a2IQ), Jeff Geerling. Setting up many machines
- [Server Monitoring // Prometheus and Grafana Tutorial](https://www.youtube.com/watch?v=9TJx7QTrTyo), Christian Lempa. Watching a server with dashboards
- [Kubernetes Tutorial for Beginners (FULL COURSE in 4 Hours)](https://www.youtube.com/watch?v=X48VuDVv0do), TechWorld with Nana. Kubernetes last

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [MichaelCade/90DaysOfDevOps](https://github.com/MichaelCade/90DaysOfDevOps) | A daily study plan | 31k | 2026-06-24 |
| [milanm/DevOps-Roadmap](https://github.com/milanm/DevOps-Roadmap) | A path with resources to follow | 21k | 2026-12-28 |
| [bregman-arie/devops-exercises](https://github.com/bregman-arie/devops-exercises) | Questions to test what you learned | 87k | 2025-12-27 |
| [docker/awesome-compose](https://github.com/docker/awesome-compose) | Ready examples of apps with Compose | 47k | 2026-12-22 |
| [stefanprodan/podinfo](https://github.com/stefanprodan/podinfo) | A tiny app to practise deploying | 6.1k | 2026-12-24 |
| [GoogleCloudPlatform/microservices-demo](https://github.com/GoogleCloudPlatform/microservices-demo) | A shop made of many services, for later | 21k | 2026-12-22 |
| [kelseyhightower/kubernetes-the-hard-way](https://github.com/kelseyhightower/kubernetes-the-hard-way) | Build Kubernetes by hand, for later | 51k | 2025-04-10 |
| [dastergon/awesome-sre](https://github.com/dastergon/awesome-sre) | Reading list about keeping services running | 14k | 2025-08-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1991 | Linus Torvalds releases the first Linux kernel | [wikipedia.org](https://en.wikipedia.org/wiki/Linux) |
| 2005 | Git is born in the Linux kernel community | [git-scm.com](https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git) |
| 2006 | Amazon announces a beta of EC2, servers rented over the web | [aws.amazon.com](https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/) |
| 2009 | The first DevOps Days conference is held in Ghent | [wikipedia.org](https://en.wikipedia.org/wiki/DevOps) |
| 2011 | The Hudson build server is renamed Jenkins | [wikipedia.org](https://en.wikipedia.org/wiki/Jenkins_%28software%29) |
| 2013 | Docker is first released | [wikipedia.org](https://en.wikipedia.org/wiki/Docker_%28software%29) |
| 2014 | The first Kubernetes commit is pushed to GitHub | [kubernetes.io](https://kubernetes.io/blog/2024/06/06/10-years-of-kubernetes/) |
| 2016 | Google's Site Reliability Engineering book is published | [sre.google](https://sre.google/sre-book/preface/) |
| 2019 | GitHub announces that Actions can test and release code | [github.blog](https://github.blog/news-insights/product-news/github-actions-now-supports-ci-cd/) |
| 2024 | OpenTofu, a fork of Terraform, releases its first stable version | [opentofu.org](https://opentofu.org/blog/opentofu-is-going-ga/) |
| 2025 | Kubernetes announces that Ingress NGINX will be retired | [kubernetes.io](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/) |
| 2026 | Attackers compromise Trivy, a scanner used in many pipelines | [microsoft.com](https://www.microsoft.com/en-us/security/blog/2026/03/24/detecting-investigating-defending-against-trivy-supply-chain-compromise/) |

## How it is adapting to AI

What the numbers say:

- Google's 2025 DORA report found that 90% of software professionals surveyed use AI ([source](https://blog.google/technology/developers/dora-report-2025/)).
- In a Pulumi survey of 510 engineers, 81% let AI agents change production, 62% only with approval ([source](https://www.pulumi.com/state-of-agentic-infrastructure/)).
- A 2026 Komodor survey of 1,000 technology leaders found 75.7% still restrict what agents do alone ([source](https://komodor.com/blog/komodor-survey-ai-agent-governance-agentic-operations)).
- Bitrise reports about one in fifteen builds on its service ran on an AI-signed commit in October 2026 ([source](https://bitrise.io/blog/post/dora-metrics-ai)).
- CNCF says 66% of organizations hosting generative AI models use Kubernetes for some or all inference ([source](https://www.cncf.io/blog/2026/03/05/the-great-migration-why-every-ai-platform-is-converging-on-kubernetes/)).

Our view:

- **AI helps with:** writing pipeline files, explaining a failed build, reading long logs.
- **Still your job:** saying yes. A wrong command here takes the site down, so let AI propose and a person approve.

## Official sources

- [Bash Reference Manual, GNU](https://www.gnu.org/software/bash/manual/bash.html). The official description of Bash
- [Git reference, git-scm.com](https://git-scm.com/docs). Every Git command explained
- [Docker reference, Docker](https://docs.docker.com/reference/). Official commands and file formats
- [Kubernetes documentation](https://kubernetes.io/docs/home/). The official guide and reference
- [GitHub Actions documentation](https://docs.github.com/en/actions). How to write pipelines
- [Terraform documentation, HashiCorp](https://developer.hashicorp.com/terraform/docs). Official Terraform reference
- [Prometheus overview](https://prometheus.io/docs/introduction/overview/). How monitoring with Prometheus works
- [OpenTelemetry documentation](https://opentelemetry.io/docs/). The standard way apps report data
- [The Twelve-Factor App](https://12factor.net/). Rules for apps that deploy cleanly
- [DORA guides](https://dora.dev/guides/). Research on what helps teams deliver

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/devops.md).

[devops-beginner](https://roadmap.sh/devops-beginner), [devops](https://roadmap.sh/devops), [linux](https://roadmap.sh/linux), [docker](https://roadmap.sh/docker), [kubernetes](https://roadmap.sh/kubernetes), [aws](https://roadmap.sh/aws)
