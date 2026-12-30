# Software architecture

You decide how the parts of a system fit together, and what each choice costs.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/software-architecture.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Draw an app you already built | One box-and-arrow diagram a friend understands |
| Ring 2 | Recognise common patterns | A messy program, split into clear parts |
| Ring 1 | Design for load and failure | A link shortener on paper, with numbers |
| Ring 0 | Decide, write it down, live with it | Three decision records for a real project |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| One backend language | Learn | - | Build something first. Architecture without code is guessing |
| SQL and data modelling | Learn | 58.4% (languages) | Data is the hardest part to change later |
| Diagrams (C4, Mermaid) | Learn | - | Make the design visible |
| Decision records (ADRs) | Learn | - | One page on what you chose and why |
| Design patterns | Later | - | Names for things you've already met |
| Caches and queues | Later | - | When you can measure the need |
| Cloud services | Later | - | One provider is enough |
| Microservices first | Skip | - | Start with one well-organised application |

## Languages

- [Java](../languages/java.md). Many of the books use it
- [C#](../languages/csharp.md). Common in business systems
- [TypeScript](../languages/typescript.md). Web systems
- [Go](../languages/go.md). Small services
- [Python](../languages/python.md). Quick to sketch in
- [SQL](../languages/sql.md). In every design

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | Diagrams written as text | 92k | 2026-12-29 |
| [plantuml/plantuml](https://github.com/plantuml/plantuml) | Older text diagram tool, strong at UML | 13k | 2026-12-28 |
| [structurizr/structurizr](https://github.com/structurizr/structurizr) | C4 diagrams from one model, by C4's author | 638 | 2026-12-12 |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | Quick hand-drawn style whiteboard sketches | 138k | 2026-12-28 |
| [TNG/ArchUnit](https://github.com/TNG/ArchUnit) | Tests that enforce design rules in Java | 4.0k | 2026-12-25 |
| [sverweij/dependency-cruiser](https://github.com/sverweij/dependency-cruiser) | Checks which JavaScript modules may import which | 7.6k | 2026-12-29 |
| [import-linter/import-linter](https://github.com/import-linter/import-linter) | The same kind of import rules for Python | 1.3k | 2026-12-22 |
| [spring-projects/spring-boot](https://github.com/spring-projects/spring-boot) | A widely used Java framework | 82k | 2026-12-25 |
| [nestjs/nest](https://github.com/nestjs/nest) | Structured backend framework in TypeScript | 78k | 2026-12-28 |
| [redis/redis](https://github.com/redis/redis) | The usual cache | 78k | 2026-12-29 |
| [apache/kafka](https://github.com/apache/kafka) | Event streaming between services | 35k | 2026-12-27 |
| [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) | Collects logs, metrics and traces | 7.9k | 2026-12-29 |
| [grafana/k6](https://github.com/grafana/k6) | Load tests written as scripts | 33k | 2026-12-28 |

## Free courses

- [Software Architecture (CSSE6400), University of Queensland](https://csse6400.uqcloud.net/). University course for people who can already code
- [Software Construction (6.102), MIT](https://web.mit.edu/6.102/www/sp26/). Design good code before designing big systems
- [Software Architecture Monday, Mark Richards](https://www.developertoarchitect.com/lessons/). Short free video lessons on one idea each
- [Design Patterns, Refactoring.Guru](https://refactoring.guru/design-patterns). Pictures and examples of common patterns
- [Azure Well-Architected learning path, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/azure-well-architected-framework/). Quality goals taught with Azure examples
- [Threat Modeling Security Fundamentals, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/tm-threat-modeling-fundamentals/). Find security holes while still drawing
- [System Design in a Hurry, Hello Interview](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction). Short overview aimed at interviews
- [Distributed Systems (6.5840), MIT](https://pdos.csail.mit.edu/6.824/schedule.html). Hard course for later, with labs

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Software Architecture: Principles and Practices eLearning, CMU SEI](https://www.sei.cmu.edu/training/software-architecture-principles-practices-elearning) | Formal course from a long standing research institute | $500 | [sei.cmu.edu](https://www.sei.cmu.edu/training/software-architecture-principles-practices-elearning) |
| [Software Design and Architecture Specialization, University of Alberta](https://www.coursera.org/specializations/software-design-architecture) | Structured path from object design to architecture | Coursera Plus, $199/year sale price seen | [coursera.org](https://www.coursera.org/specializations/software-design-architecture) |
| [Modular Monolith Architecture, Milan Jovanovic](https://www.milanjovanovic.tech/modular-monolith-architecture) | Hands-on build for .NET developers | $297 list price | [milanjovanovic.tech](https://www.milanjovanovic.tech/modular-monolith-architecture) |
| [Hello Interview Premium](https://www.hellointerview.com/pricing) | System design interview practice | $47 for 1 month, shown reduced from $59 | [hellointerview.com](https://www.hellointerview.com/pricing) |

## Books

- [Architecture Patterns with Python, Harry Percival and Bob Gregory](https://www.cosmicpython.com/book/preface.html). Grows one small app into clean layers. Free to read
- [Fundamentals of Software Architecture 2nd Edition, Mark Richards and Neal Ford](https://developertoarchitect.com/books.html). The usual first full book on the job. Paid
- [Software Architecture for Developers, Simon Brown](https://leanpub.com/software-architecture-for-developers). Short and practical, from the C4 author. Paid
- [Software Engineering at Google, Winters, Manshreck and Wright](https://abseil.io/resources/swe-book). How one large company keeps code maintainable. Free to read
- [Designing Data-Intensive Applications, Martin Kleppmann](https://dataintensive.net/). The deep book on data, read it later. Paid

## YouTube

- [5 Things Every Developer Should Know about Software Architecture • Simon Brown • GOTO 2020](https://www.youtube.com/watch?v=9Az0q2XHtH8), GOTO Conferences. Start here: what architecture means for developers
- [Visualising software architecture with the C4 model - Simon Brown, Agile on the Beach 2019](https://www.youtube.com/watch?v=x2-rSnhpw0g), Agile on the Beach. Draw your app with the C4 model
- [Architecture Decision Records (ADR) as a LOG that answers "WHY?"](https://www.youtube.com/watch?v=6H6zfCNeqek), CodeOpinion. Write down why you decided
- [Modular Monoliths • Simon Brown • GOTO 2018](https://www.youtube.com/watch?v=5OjqD-ow8GE), GOTO Conferences. Tidy boundaries inside one application
- [System Design Course – APIs, Databases, Caching, CDNs, Load Balancing & Production Infra](https://www.youtube.com/watch?v=C842vFY5kRo), freeCodeCamp.org. From one server to many
- [The Many Meanings of Event-Driven Architecture • Martin Fowler • GOTO 2017](https://www.youtube.com/watch?v=STKCRSUsyP0), GOTO Conferences. Four different things people call event driven
- [How to Think Like an Architect - Mark Richards](https://www.youtube.com/watch?v=W7Krz__jJUg), Developer Summit. Weighing trade-offs like an architect
- [Thinking Like an Architect - Gregor Hohpe - NDC London 2025](https://www.youtube.com/watch?v=xtxfrxf0mfE), NDC Conferences. How an architect thinks and explains

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | Broad free syllabus for system design | 381k | 2026-09-15 |
| [karanpratapsingh/system-design](https://github.com/karanpratapsingh/system-design) | A full written course | 48k | 2026-12-13 |
| [mehdihadeli/awesome-software-architecture](https://github.com/mehdihadeli/awesome-software-architecture) | Sorted list of articles and talks | 12k | 2026-11-25 |
| [DovAmir/awesome-design-patterns](https://github.com/DovAmir/awesome-design-patterns) | Directory of patterns by topic | 50k | 2026-12-23 |
| [iluwatar/java-design-patterns](https://github.com/iluwatar/java-design-patterns) | Runnable examples of many patterns | 95k | 2026-10-08 |
| [kgrzybek/modular-monolith-with-ddd](https://github.com/kgrzybek/modular-monolith-with-ddd) | A worked modular monolith, last push 2024 | 14k | 2024-06-04 |
| [ardalis/CleanArchitecture](https://github.com/ardalis/CleanArchitecture) | Starter showing dependencies pointing inward, in .NET | 19k | 2026-12-23 |
| [dotnet/eShop](https://github.com/dotnet/eShop) | Microsoft sample shop split into services | 11k | 2026-12-21 |
| [GoogleCloudPlatform/microservices-demo](https://github.com/GoogleCloudPlatform/microservices-demo) | Sample microservices shop you can deploy | 21k | 2026-12-22 |
| [ddd-crew/ddd-starter-modelling-process](https://github.com/ddd-crew/ddd-starter-modelling-process) | Step by step way to find boundaries | 6.1k | 2026-08-23 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1968 | Edsger Dijkstra did research that is counted as an origin of software architecture | [wikipedia.org](https://en.wikipedia.org/wiki/Software_architecture) |
| 1972 | David Parnas published his paper on how to split systems into modules | [wikipedia.org](https://en.wikipedia.org/wiki/David_Parnas) |
| 1994 | The book Design Patterns was published | [wikipedia.org](https://en.wikipedia.org/wiki/Design_Patterns) |
| 1995 | Philippe Kruchten published the 4+1 view model of architecture | [wikipedia.org](https://en.wikipedia.org/wiki/4%2B1_architectural_view_model) |
| 1996 | Mary Shaw and David Garlan wrote a book on software architecture as a discipline | [wikipedia.org](https://en.wikipedia.org/wiki/Software_architecture) |
| 2000 | Roy Fielding defined REST in his PhD dissertation | [wikipedia.org](https://en.wikipedia.org/wiki/REST) |
| 2001 | Seventeen people met at Snowbird and produced the Agile Manifesto | [agilemanifesto.org](https://agilemanifesto.org/history.html) |
| 2011 | Michael Nygard described recording architecture decisions | [cognitect.com](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) |
| 2014 | James Lewis and Martin Fowler published their article on microservices | [martinfowler.com](https://martinfowler.com/articles/microservices.html) |
| 2014 | Amazon introduced AWS Lambda, which runs code in response to events | [aws.amazon.com](https://aws.amazon.com/about-aws/whats-new/2014/11/13/introducing-aws-lambda/) |
| 2024 | Anthropic open-sourced the Model Context Protocol for connecting AI assistants to data | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2025 | The Linux Foundation announced the Agentic AI Foundation, including MCP and AGENTS.md | [linuxfoundation.org](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) |

## How it is adapting to AI

What the numbers say:

- By September 2026, more than 40% of pull requests on GitHub started with an agent, up from 17% in March ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- In the 2025 DORA research, 90% of software professionals surveyed had adopted AI ([source](https://blog.google/technology/developers/dora-report-2025/)).
- In the same DORA research, 30% of respondents trusted AI output a little or not at all ([source](https://blog.google/technology/developers/dora-report-2025/)).
- Sonar's 2026 survey of over 1,100 developers found 96% do not fully trust AI-generated code ([source](https://www.sonarsource.com/blog/state-of-code-developer-survey-report-the-current-reality-of-ai-coding/)).
- In the 2026 Stack Overflow survey, 48% said they trust AI when they can easily check the answers ([source](https://survey.stackoverflow.co/2026/ai)).
- By December 2025 there were more than 10,000 published MCP servers, the Linux Foundation said ([source](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)).

Our view:

- **AI helps with:** listing options, drawing a first diagram, arguing the other side of your decision.
- **Still your job:** the decision. Design mistakes are the opposite of easy to check: they show up months later. As agents write more code, clear boundaries matter more, because they limit how much one bad change can break.

## Official sources

- [C4 model](https://c4model.com/). A simple way to draw systems
- [Architectural Decision Records](https://adr.github.io/). Templates for writing decisions down
- [arc42](https://arc42.org/overview). A ready outline for architecture documents
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/). Patterns useful on any cloud
- [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/). Questions to ask of a design
- [ISO/IEC/IEEE 42010 website](http://www.iso-architecture.org/42010/). The standard for describing an architecture
- [UML specification, Object Management Group](https://www.omg.org/spec/UML/). The official definition of UML
- [Threat Modeling, OWASP](https://owasp.org/www-community/Threat_Modeling). How to look for security problems early
- [Amazon Builders' Library](https://aws.amazon.com/builders-library/). How Amazon engineers handle failure and load
- [Software Architecture Guide, Martin Fowler](https://martinfowler.com/architecture/). The best starting page for further reading

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[software-architect](https://roadmap.sh/software-architect), [software-design-architecture](https://roadmap.sh/software-design-architecture), [system-design](https://roadmap.sh/system-design), [api-design](https://roadmap.sh/api-design)
