# DevOps: everything to learn

The full list for the [DevOps page](../fields/devops.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: live in the terminal

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| A language | Learn | For scripts and small tools. Python if you are unsure | Python; Go; Ruby; Rust; JavaScript / Node.js |
| An operating system | Learn | Linux first. Ubuntu is an easy start | Linux: Ubuntu / Debian, SUSE Linux, RHEL and derivatives; Unix: FreeBSD, OpenBSD, NetBSD; Windows |
| Terminal | Learn | Your daily tool | Bash; PowerShell; scripting; editors: Vim, Nano, Emacs; process monitoring; performance monitoring; networking tools; text manipulation |
| Version control | Learn | Every change has a history | Git; GitHub; GitLab; Bitbucket; VCS hosting |

## Ring 2: put one app online

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Networking | Learn | Most outages end up here | OSI model; DNS; HTTP; HTTPS; SSL / TLS; SSH; FTP / SFTP |
| Email | Later | Why your mail lands in spam | SMTP; IMAP; POP3S; SPF; DMARC; Domain Keys; white / grey listing |
| What stands in front of an app | Learn | Know what each does and how to set it up | web servers: Nginx, Caddy, Apache, Tomcat, IIS; forward proxy; reverse proxy; caching server; firewall; load balancer |
| Containers | Learn | The same app on every machine | Docker; LXC |
| A cloud provider | Learn | Pick one. AWS has the most users in the survey we cite | AWS; Azure; Google Cloud; Cloudflare; Digital Ocean; Hetzner; Contabo; Heroku; Alibaba Cloud |
| Serverless | Later | Run a function, not a server | AWS Lambda; Azure Functions; GCP Functions; Cloudflare; Vercel; Netlify |

## Ring 1: automate it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| CI / CD | Learn | Test and release on every push | GitHub Actions (our pick); GitLab CI; Jenkins; Circle CI; TeamCity; Octopus Deploy |
| Provisioning | Learn | Servers described in a file | Terraform; Pulumi; AWS CDK; CloudFormation |
| Configuration management | Later | Setting many machines up the same way | Ansible; Chef; Puppet |
| Secret management | Learn | Passwords never go in the code | Vault; SOPs; Sealed Secrets; cloud specific tools |

## Ring 0: run it at scale

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Container orchestration | Later | Many containers on many machines | Kubernetes; GKE / EKS / AKS; AWS ECS / Fargate; Docker Swarm |
| Infrastructure monitoring | Learn | Is the machine healthy | Prometheus; Grafana; Zabbix; Datadog |
| Application monitoring | Learn | Is the app healthy | OpenTelemetry; Jaeger; New Relic; Datadog; Prometheus |
| Logs | Learn | What happened, in order | Loki; Elastic Stack; Graylog; Splunk; Papertrail |
| Artifacts | Later | Where built files are kept | Artifactory; Nexus; Cloud Smith |
| GitOps | Later | The repository decides what runs | ArgoCD; FluxCD |
| Service mesh | Later | Traffic rules between many services | Istio; Linkerd; Consul; Envoy |
| Cloud design patterns | Later | Known answers to known problems | availability; data management; design and implementation; management and monitoring |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Reliability targets | Learn | Decide how good is good enough | SLIs; SLOs; error budgets | [sre.google](https://sre.google/sre-book/service-level-objectives/) | 0 |
| Incidents | Learn | What to do at 3 a.m., and what to write afterwards | on-call; runbooks; blameless postmortems | [sre.google](https://sre.google/sre-book/postmortem-culture/) | 0 |
| Supply chain security | Learn | Prove what you are shipping | image scanning; SBOM; signing with Cosign; SLSA | [slsa.dev](https://slsa.dev/) | 1 |
| Cloud access rules | Learn | Give each thing only the access it needs | IAM; least privilege; short-lived credentials | [docs.aws.amazon.com](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) | 1 |
| Cost | Later | The bill is also your job | FinOps; budgets; alerts | [finops.org](https://www.finops.org/introduction/what-is-finops/) | 0 |
| Kubernetes extras | Later | You will need these soon after the basics | Helm; Gateway API | [gateway-api.sigs.k8s.io](https://gateway-api.sigs.k8s.io/) | 0 |
| Platform engineering | Later | Tools that let other teams help themselves | internal developer platform; self-service | [tag-app-delivery.cncf.io](https://tag-app-delivery.cncf.io/whitepapers/platforms/) | 0 |
| Measuring delivery | Later | Are we getting better | DORA metrics | [dora.dev](https://dora.dev/guides/dora-metrics-four-keys/) | 0 |

## Changed since the roadmap

- Heroku still accepts new customers, but new Enterprise contracts are limited ([Heroku](https://www.heroku.com/blog/an-update-on-heroku/)). We would pick another cloud to learn on.

## Where the topics come from

Topic names were checked against the [roadmap.sh devops roadmap](https://roadmap.sh/devops), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
