# DevOps: everything to learn

The full list for the [DevOps page](../fields/devops.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: live in the terminal

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| A language | Learn | For scripts and small tools. Python if you are unsure | [Python](https://docs.python.org/3/tutorial/index.html); [Go](https://go.dev/tour/); [Ruby](https://www.ruby-lang.org/en/documentation/quickstart/); [Rust](https://doc.rust-lang.org/book/); [JavaScript / Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) |
| An operating system | Learn | Linux first. Ubuntu is an easy start | [Linux: Ubuntu / Debian, SUSE Linux, RHEL and derivatives](https://ubuntu.com/tutorials/command-line-for-beginners); [Unix: FreeBSD, OpenBSD, NetBSD](https://docs.freebsd.org/en/books/handbook/introduction/); [Windows](https://learn.microsoft.com/en-us/windows-server/get-started/get-started-with-windows-server) |
| Terminal | Learn | Your daily tool | [Bash](https://linuxcommand.org/lc3_learning_the_shell.php); [PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started); [scripting](https://linuxcommand.org/lc3_writing_shell_scripts.php); [editors: Vim, Nano, Emacs](https://missing.csail.mit.edu/2020/editors/); [process monitoring](https://www.digitalocean.com/community/tutorials/how-to-use-ps-kill-and-nice-to-manage-processes-in-linux); [performance monitoring](https://missing.csail.mit.edu/2020/debugging-profiling/); [networking tools](https://www.freecodecamp.org/news/linux-networking-commands-for-beginners/); [text manipulation](https://www.digitalocean.com/community/tutorials/the-basics-of-using-the-sed-stream-editor-to-manipulate-text-in-linux) |
| Version control | Learn | Every change has a history | [Git](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F); [GitHub](https://docs.github.com/en/get-started/start-your-journey/hello-world); [GitLab](https://docs.gitlab.com/tutorials/make_first_git_commit/); [Bitbucket](https://www.atlassian.com/git/tutorials/learn-git-with-bitbucket-cloud); [VCS hosting](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows) |

## Ring 2: put one app online

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Networking | Learn | Most outages end up here | [OSI model](https://aws.amazon.com/what-is/osi-model/); [DNS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name); [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview); [HTTPS](https://howhttps.works/); [SSL / TLS](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security); [SSH](https://www.digitalocean.com/community/tutorials/ssh-essentials-working-with-ssh-servers-clients-and-keys); [FTP / SFTP](https://www.digitalocean.com/community/tutorials/how-to-use-sftp-to-securely-transfer-files-with-a-remote-server) |
| Email | Later | Why your mail lands in spam | [SMTP](https://aws.amazon.com/what-is/smtp/); [IMAP](https://en.wikipedia.org/wiki/Internet_Message_Access_Protocol); [POP3S](https://en.wikipedia.org/wiki/Post_Office_Protocol); [SPF](https://support.google.com/a/answer/33786?hl=en); [DMARC](https://support.google.com/a/answer/2466580?hl=en); [Domain Keys](https://support.google.com/a/answer/174124?hl=en); [white / grey listing](https://en.wikipedia.org/wiki/Greylisting_%28email%29) |
| What stands in front of an app | Learn | Know what each does and how to set it up | [web servers: Nginx, Caddy, Apache, Tomcat, IIS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server); [forward proxy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling); [reverse proxy](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/); [caching server](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching); [firewall](https://www.digitalocean.com/community/tutorials/how-to-set-up-a-firewall-with-ufw-on-ubuntu); [load balancer](https://aws.amazon.com/what-is/load-balancing/) |
| Containers | Learn | The same app on every machine | [Docker](https://docs.docker.com/get-started/introduction/); [LXC](https://linuxcontainers.org/lxc/getting-started/) |
| A cloud provider | Learn | Pick one. AWS has the most users in the survey we cite | [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html); [Azure](https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/); [Google Cloud](https://docs.cloud.google.com/docs/get-started); [Cloudflare](https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/); [Digital Ocean](https://docs.digitalocean.com/products/droplets/getting-started/quickstart/); [Hetzner](https://docs.hetzner.com/cloud/servers/getting-started/creating-a-server/); [Contabo](https://help.contabo.com/en/support/solutions/articles/103000271271-how-do-i-connect-to-my-contabo-server-for-the-first-time-); [Heroku](https://devcenter.heroku.com/articles/getting-started-with-python); [Alibaba Cloud](https://alibabacloud.com/help/en/elastic-compute-service/latest/quick-start-for-linux-instances) |
| Serverless | Later | Run a function, not a server | [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html); [Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview); [GCP Functions](https://docs.cloud.google.com/run/docs/quickstarts/functions/deploy-functions-console); [Cloudflare](https://developers.cloudflare.com/workers/get-started/guide/); [Vercel](https://vercel.com/docs/functions/quickstart); [Netlify](https://docs.netlify.com/build/functions/get-started/) |

## Ring 1: automate it

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| CI / CD | Learn | Test and release on every push | [GitHub Actions (our pick)](https://docs.github.com/en/actions/get-started/quickstart); [GitLab CI](https://docs.gitlab.com/ci/quick_start/); [Jenkins](https://www.jenkins.io/doc/pipeline/tour/hello-world/); [Circle CI](https://circleci.com/docs/guides/getting-started/getting-started/); [TeamCity](https://www.jetbrains.com/help/teamcity/configure-and-run-your-first-build.html); [Octopus Deploy](https://octopus.com/docs/getting-started/first-deployment) |
| Provisioning | Learn | Servers described in a file | [Terraform](https://developer.hashicorp.com/terraform/tutorials/aws-get-started); [Pulumi](https://www.pulumi.com/docs/get-started/); [AWS CDK](https://docs.aws.amazon.com/cdk/v2/guide/hello-world.html); [CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/gettingstarted.walkthrough.html) |
| Configuration management | Later | Setting many machines up the same way | [Ansible](https://docs.ansible.com/projects/ansible/latest/getting_started/index.html); [Chef](https://docs.chef.io/client/); [Puppet](https://help.puppet.com/core/current/Content/PuppetCore/puppet_overview.htm) |
| Secret management | Learn | Passwords never go in the code | [Vault](https://developer.hashicorp.com/vault/tutorials/get-started); [SOPs](https://getsops.io/docs/); [Sealed Secrets](https://github.com/bitnami-labs/sealed-secrets); [cloud specific tools](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) |

## Ring 0: run it at scale

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Container orchestration | Later | Many containers on many machines | [Kubernetes](https://kubernetes.io/docs/tutorials/kubernetes-basics/); [GKE / EKS / AKS](https://docs.cloud.google.com/kubernetes-engine/docs/deploy-app-cluster); [AWS ECS / Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html); [Docker Swarm](https://docs.docker.com/engine/swarm/swarm-tutorial/) |
| Infrastructure monitoring | Learn | Is the machine healthy | [Prometheus](https://prometheus.io/docs/prometheus/latest/getting_started/); [Grafana](https://grafana.com/docs/grafana/latest/fundamentals/getting-started/first-dashboards/); [Zabbix](https://zabbix.com/documentation/current/en/manual/installation/guides/basic_config/login); [Datadog](https://docs.datadoghq.com/getting_started/agent/) |
| Application monitoring | Learn | Is the app healthy | [OpenTelemetry](https://opentelemetry.io/docs/concepts/observability-primer/); [Jaeger](https://www.jaegertracing.io/docs/latest/getting-started/); [New Relic](https://docs.newrelic.com/docs/apm/new-relic-apm/getting-started/introduction-apm/); [Datadog](https://docs.datadoghq.com/getting_started/tracing/); [Prometheus](https://prometheus.io/docs/tutorials/instrumenting_http_server_in_go/) |
| Logs | Learn | What happened, in order | [Loki](https://grafana.com/docs/loki/latest/get-started/overview/); [Elastic Stack](https://www.elastic.co/docs/get-started); [Graylog](https://go2docs.graylog.org/current/getting_in_log_data/getting_in_log_data.html); [Splunk](https://help.splunk.com/en/splunk-enterprise/get-started/search-tutorial); [Papertrail](https://www.papertrail.com/help/) |
| Artifacts | Later | Where built files are kept | [Artifactory](https://docs.jfrog.com/artifactory/docs/getting-started); [Nexus](https://help.sonatype.com/en/using-nexus-repository.html); [Cloud Smith](https://docs.cloudsmith.com/guides/setting-up-your-cloudsmith-account-and-workspace) |
| GitOps | Later | The repository decides what runs | [ArgoCD](https://argo-cd.readthedocs.io/en/stable/getting_started/); [FluxCD](https://fluxcd.io/flux/get-started/) |
| Service mesh | Later | Traffic rules between many services | [Istio](https://istio.io/latest/docs/setup/getting-started/); [Linkerd](https://linkerd.io/2/getting-started/); [Consul](https://developer.hashicorp.com/consul/docs/intro); [Envoy](https://www.envoyproxy.io/docs/envoy/latest/start/quick-start/) |
| Cloud design patterns | Later | Known answers to known problems | [availability](https://learn.microsoft.com/en-us/azure/well-architected/reliability/design-patterns); [data management](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside); [design and implementation](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig); [management and monitoring](https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Reliability targets | Learn | Decide how good is good enough | [SLIs](https://sre.google/workbook/implementing-slos/); [SLOs](https://sre.google/sre-book/service-level-objectives/); [error budgets](https://sre.google/sre-book/embracing-risk/) | [sre.google](https://sre.google/sre-book/service-level-objectives/) | 0 |
| Incidents | Learn | What to do at 3 a.m., and what to write afterwards | [on-call](https://sre.google/sre-book/being-on-call/); [runbooks](https://www.pagerduty.com/resources/learn/what-is-a-runbook/); [blameless postmortems](https://sre.google/sre-book/postmortem-culture/) | [sre.google](https://sre.google/sre-book/postmortem-culture/) | 0 |
| Supply chain security | Learn | Prove what you are shipping | [image scanning](https://docs.docker.com/scout/quickstart/); [SBOM](https://docs.docker.com/build/metadata/attestations/sbom/); [signing with Cosign](https://docs.sigstore.dev/quickstart/quickstart-cosign/); [SLSA](https://slsa.dev/spec/v1.2/about) | [slsa.dev](https://slsa.dev/) | 1 |
| Cloud access rules | Learn | Give each thing only the access it needs | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html); [least privilege](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html); [short-lived credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html) | [docs.aws.amazon.com](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) | 1 |
| Cost | Later | The bill is also your job | [FinOps](https://www.finops.org/introduction/what-is-finops/); [budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html); [alerts](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html) | [finops.org](https://www.finops.org/introduction/what-is-finops/) | 0 |
| Kubernetes extras | Later | You will need these soon after the basics | [Helm](https://helm.sh/docs/intro/quickstart/); [Gateway API](https://gateway-api.sigs.k8s.io/guides/getting-started/) | [gateway-api.sigs.k8s.io](https://gateway-api.sigs.k8s.io/) | 0 |
| Platform engineering | Later | Tools that let other teams help themselves | [internal developer platform](https://tag-app-delivery.cncf.io/whitepapers/platforms/); [self-service](https://learn.microsoft.com/en-us/platform-engineering/about/self-service) | [tag-app-delivery.cncf.io](https://tag-app-delivery.cncf.io/whitepapers/platforms/) | 0 |
| Measuring delivery | Later | Are we getting better | [DORA metrics](https://dora.dev/guides/dora-metrics/) | [dora.dev](https://dora.dev/guides/dora-metrics-four-keys/) | 0 |
| Users and permissions | Learn | Decide who may read, change and run files | file permissions; users and groups; sudo | [linuxcommand.org](https://linuxcommand.org/lc3_lts0090.php) | 3 |
| Addresses and ports | Learn | Every connection needs an address and a port | IP addresses; ports; subnets; CIDR | [digitalocean.com](https://www.digitalocean.com/community/tutorials/understanding-ip-addresses-subnets-and-cidr-notation-for-networking) | 3 |
| Services on a server | Learn | Keep your app running after you log out | systemd; systemctl; journalctl; cron | [digitalocean.com](https://www.digitalocean.com/community/tutorials/how-to-use-systemctl-to-manage-systemd-services-and-units) | 2 |
| Compose and YAML | Learn | Run an app and its database together | YAML; Docker Compose; environment variables | [docs.docker.com](https://docs.docker.com/compose/gettingstarted/) | 2 |
| Free certificates | Learn | HTTPS on your own site without paying | Let's Encrypt; ACME; automatic renewal | [letsencrypt.org](https://letsencrypt.org/getting-started/) | 2 |
| Backups and recovery | Learn | A backup counts only after a restore works | backups; restore tests; disaster recovery | [docs.aws.amazon.com](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html) | 2 |
| Safe releases | Learn | Ship a new version and undo it quickly | rolling updates; blue green; canary; rollback | [martinfowler.com](https://martinfowler.com/bliki/BlueGreenDeployment.html) | 1 |
| AI agents in operations | Later | Let AI propose changes and a person approve them | read-only access; human approval; agent permissions; guardrails | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | 0 |

## Changed since the roadmap

- Heroku still accepts new customers, but new Enterprise contracts are limited ([Heroku](https://www.heroku.com/blog/an-update-on-heroku/)). We would pick another cloud to learn on.

## Where the topics come from

Topic names were checked against the [roadmap.sh devops roadmap](https://roadmap.sh/devops), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
