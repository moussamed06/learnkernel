# Software architecture: everything to learn

The full list for the [Software architecture page](../fields/software-architecture.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: write good code first

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The role | Learn | Mostly deciding and explaining | what software architecture is; what a software architect is; levels: application, solution, enterprise |
| Programming languages | Learn | Know one deeply, read several | Java, Kotlin, Scala, Swift; Python; Ruby; Go; JavaScript / TypeScript; .NET based |
| Tools | Learn | Where the team works | Git; GitHub; Slack; Trello; Atlassian tools |

## Ring 2: patterns inside one app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Design principles | Learn | Reasons, not rules | OOP; SOLID; TDD; DDD; MVC, MVP, MVVM; functional programming; reactive programming; actors |
| Data | Learn | The hardest thing to change later | SQL databases; NoSQL databases; ACID; CAP theorem |
| APIs | Learn | The promises between systems | REST; GraphQL; gRPC; SOAP and ESB in older companies; BPM and BPEL; messaging queues; integrations |
| Web and mobile | Later | What the user's side needs | React, Vue, Angular; SPA, SSR, SSG; microfrontends; W3C and WHATWG standards |
| Security | Learn | Designed in, not added on | hashing algorithms; PKI; OWASP; auth strategies |

## Ring 1: patterns between systems

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Architecture styles | Learn | Start simple. Each split costs something | client / server; layered; service oriented; microservices; serverless; CQRS; eventual consistency; distributed systems |
| Networks | Learn | What the arrows on your diagram really are | OSI; TCP/IP model; HTTP, HTTPS; proxies; firewalls |
| Operations | Learn | Someone has to run it | Linux / Unix; containers; CI / CD; Infrastructure as Code; cloud providers; serverless concepts; service mesh; cloud design patterns |
| Analytics | Later | Data too big for one machine | Hadoop, Spark, MapReduce; ETL; datawarehouses and their principles |

## Ring 0: lead

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Responsibilities | Learn | What people come to you for | technology decisions; design and architecture decisions; requirements elicitation; documentation; enforcing standards; working with others; consulting and coaching developers |
| Skills that matter | Learn | Harder than the technical ones | decision making; simplifying things; how to code; communication; estimating and evaluating; balance; marketing your ideas |
| Ways of working | Later | You will meet most of these words | agile model; Scrum; Kanban; XP; LeSS; SaFE; PMI; ITIL; Prince2; RUP; management |
| Frameworks and certificates | Later | Mostly for very large companies | TOGAF; UML; BABOK; IAF; certifications |
| Enterprise software | Later | Learn it if your employer runs it | MS Dynamics; SAP ERP, HANA, Business Objects; EMC DMS; IBM BPM; Salesforce |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Writing decisions down | Learn | Future you will ask why | architecture decision records (ADRs) | [adr.github.io](https://adr.github.io/) | 1 |
| Diagrams people understand | Learn | Simpler than UML for most teams | C4 model | [c4model.com](https://c4model.com/) | 2 |
| Quality goals | Learn | Choose what matters most, because you can't have it all | performance; availability; security; cost; trade-offs | [aws.amazon.com](https://aws.amazon.com/architecture/well-architected/) | 1 |
| Modular monolith | Learn | Tidy inside, one app outside | modules; boundaries; splitting later | [martinfowler.com](https://martinfowler.com/bliki/MonolithFirst.html) | 1 |
| Event-driven systems | Later | Parts that react, not call | events; outbox; sagas | [martinfowler.com](https://martinfowler.com/articles/201701-event-driven.html) | 1 |
| Seeing it run | Learn | You can't improve what you can't see | logs, metrics and traces; SLOs; failure planning | [opentelemetry.io](https://opentelemetry.io/docs/concepts/observability-primer/) | 0 |
| Teams and systems | Later | Software ends up shaped like the company | Conway's law; team boundaries | [martinfowler.com](https://martinfowler.com/bliki/ConwaysLaw.html) | 0 |
| Checks that run by themselves | Later | Rules nobody has to remember | fitness functions; architecture tests | [thoughtworks.com](https://www.thoughtworks.com/radar/techniques/architectural-fitness-function) | 0 |
| AI in the design | Learn | A part that is sometimes wrong | where a model fits; cost; fallbacks; what agents may touch | [martinfowler.com](https://martinfowler.com/articles/gen-ai-patterns/) | 0 |
| Threat modeling | Learn | Cheaper before the build | trust boundaries; data flows; STRIDE | [owasp.org](https://owasp.org/www-community/Threat_Modeling) | 1 |

## Where the topics come from

Topic names were checked against the [roadmap.sh software-architect roadmap](https://roadmap.sh/software-architect), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
