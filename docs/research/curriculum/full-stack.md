# Full stack: everything to learn

The full list for the [Full stack page](../fields/full-stack.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: a static page

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Page | Learn | Structure and looks | [HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content); [CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics). Checkpoint: static webpages |
| Working with others | Learn | History and teamwork | [Git](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository); [GitHub](https://docs.github.com/en/get-started/start-your-journey/hello-world). Checkpoint: collaborative work |

## Ring 2: an interactive app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Behaviour | Learn | Make it react | [JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting). Checkpoint: interactivity |
| Packages | Learn | Using other people's code | [npm](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Package_management). Checkpoint: external packages |
| Interface | Learn | Components and styling. Fine to leave until after ring 1 | [React](https://react.dev/learn); [Tailwind CSS](https://tailwindcss.com/docs/styling-with-utility-classes). Checkpoint: frontend apps |

## Ring 1: a real backend

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Server code | Learn | The same language on the server | [Node.js, or another backend language](https://nodejs.org/learn/getting-started/introduction-to-nodejs). Checkpoint: CLI apps |
| Data | Learn | Keep what users type | [PostgreSQL](https://www.postgresql.org/docs/current/tutorial.html). Checkpoint: simple CRUD apps (create, read, update, delete) |
| API and logins | Learn | Connect the two halves | [RESTful APIs](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design); [JWT auth](https://www.jwt.io/introduction); [Redis](https://redis.io/docs/latest/develop/get-started/data-store/). Checkpoint: complete app |

## Ring 0: online, and staying there

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Linux | Learn | What the server runs | [Linux basics](https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/) |
| Cloud | Learn | One provider is enough | [basic AWS services](https://aws.amazon.com/getting-started/cloud-essentials/); [EC2 (servers)](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html); [S3 (files)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html); [VPC (network)](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html); [Route53 (domains)](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html); [SES (email)](https://docs.aws.amazon.com/ses/latest/dg/getting-started-sending.html). Checkpoint: deployment |
| Release and watch | Learn | No more copying files by hand | [GitHub Actions for CI / CD](https://docs.github.com/en/actions/get-started/quickstart); [Monit for monitoring](https://servers.com/docs/tutorials/monitoring/using-monit-process-monitoring-on-ubuntu-debian). Checkpoints: CI / CD, monitoring |
| Automate the servers | Later | When you have more than one | [Ansible (sets machines up)](https://docs.ansible.com/ansible/latest/getting_started/get_started_ansible.html); [Terraform (creates them)](https://developer.hashicorp.com/terraform/tutorials/aws-get-started/aws-create). Checkpoints: automation, infrastructure |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| TypeScript | Learn | The roadmap stops at JavaScript. 43.8% of surveyed developers use TypeScript | [types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html); [typed API responses](https://zod.dev/basics) | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/technology/data) | 1 |
| Testing | Learn | There is no testing step in the roadmap | [unit tests](https://vitest.dev/guide/); [browser tests with Playwright](https://playwright.dev/docs/writing-tests) | [playwright.dev](https://playwright.dev/docs/intro) | 1 |
| Security | Learn | You now own the login page | [OWASP Top 10](https://owasp.org/Top10/2025/); [checking input on the server](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html); [permissions](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | [owasp.org](https://owasp.org/Top10/2025/) | 1 |
| Containers | Later | The most used tool in its part of the survey | [Docker](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/); [Docker Compose](https://docs.docker.com/compose/gettingstarted/) | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/technology/data) | 0 |
| Accessibility | Learn | Everyone should be able to use it | [keyboard use](https://webaim.org/techniques/keyboard/); [contrast](https://webaim.org/articles/contrast/); [labels](https://webaim.org/techniques/forms/controls) | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/Accessibility) | 2 |
| Browser tools | Learn | Shows why your page looks or acts wrong | inspecting HTML and CSS; console errors; network tab | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools) | 3 |
| Responsive design | Learn | Pages must work on phones too | flexible layouts; media queries; mobile first | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) | 3 |
| AI coding assistants | Learn | Most developers use them, so learn to check them | asking clear questions; reading and testing AI code; knowing its limits | [survey.stackoverflow.co](https://survey.stackoverflow.co/2026/ai) | 3 |
| How the web works | Learn | Every part of your app talks this way | HTTP requests and responses; methods and status codes; headers and cookies | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) | 2 |
| Talking to a server | Learn | How the page gets data without reloading | promises; async and await; fetch; handling errors | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests) | 2 |
| Database design | Learn | Badly shaped data is painful to fix later | tables and relations; joins; indexes; schema migrations | [prisma.io](https://www.prisma.io/dataguide/types/relational/what-are-database-migrations) | 1 |
| Logins beyond JWT | Learn | JWT alone does not make logins safe | password hashing; sessions and cookies; OAuth sign-in; passkeys | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication) | 1 |
| Secrets and settings | Learn | Keys pasted into code get stolen | environment variables; .env files; keeping keys out of Git | [nodejs.org](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs) | 1 |
| React framework | Later | React itself suggests one for new apps | Next.js; routing; server rendering | [react.dev](https://react.dev/learn/creating-a-react-app) | 1 |
| AI features in apps | Later | Many new apps call a language model | calling an LLM API from the server; keeping the key secret; cost limits | [developers.openai.com](https://developers.openai.com/api/docs/quickstart) | 1 |
| HTTPS and web server | Learn | A live site needs an encrypted connection | certificates; HTTPS; reverse proxy | [caddyserver.com](https://caddyserver.com/docs/quick-starts/https) | 0 |
| Cloud costs and access | Learn | A forgotten server can send you a big bill | budget alerts; users and permissions (IAM); MFA; deleting unused things | [docs.aws.amazon.com](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) | 0 |
| Logs and errors | Learn | Monit sees the server, not bugs in your code | application logs; error tracking; alerts | [docs.sentry.io](https://docs.sentry.io/product/sentry-basics/) | 0 |
| Kubernetes | Skip | Built for running many containers, not your first app | clusters; pods; orchestration | [kubernetes.io](https://kubernetes.io/docs/concepts/overview/) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh full-stack roadmap](https://roadmap.sh/full-stack), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
