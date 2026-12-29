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
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | Diagrams written as text | 92k | 2026-12-28 |
| [plantuml/plantuml](https://github.com/plantuml/plantuml) | The older alternative | 13k | 2026-12-28 |
| [redis/redis](https://github.com/redis/redis) | The usual cache | 78k | 2026-12-29 |
| [spring-projects/spring-boot](https://github.com/spring-projects/spring-boot) | A framework with strong structure | 82k | 2026-12-25 |
| [nestjs/nest](https://github.com/nestjs/nest) | The same idea in TypeScript | 78k | 2026-12-28 |

## Free courses

- [Software Architecture Guide, Martin Fowler](https://martinfowler.com/architecture/). Best free reading
- [System Design in a Hurry, Hello Interview](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction). Short, and aimed at interviews
- [Distributed Systems, MIT](https://pdos.csail.mit.edu/6.824/). Free materials. Hard
- [Design patterns, Refactoring.Guru](https://refactoring.guru/design-patterns). Pictures and examples

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Software Architecture: Principles and Practices (SEI, Carnegie Mellon)](https://www.sei.cmu.edu/training/software-architecture-principles-practices-elearning) | Serious and formal. For working developers | $500 | [sei.cmu.edu](https://www.sei.cmu.edu/training/software-architecture-principles-practices-elearning) |
| [Software Design and Architecture (Alberta, Coursera)](https://www.coursera.org/specializations/software-design-architecture) | Best for beginners who know Java | Coursera Plus, $59/month or $399/year | [aicoursesreviewed.com](https://www.aicoursesreviewed.com/best-ai-engineering-courses) |
| [Grokking Modern System Design (Educative)](https://www.educative.io/courses/grokking-the-system-design-interview) | Interview practice | $298/year list, usually discounted | [codingbootcampguides.com](https://codingbootcampguides.com/careers/best-system-design-courses) |

## YouTube

- [System Design for Beginners Course](https://www.youtube.com/watch?v=m8Icp_Cid5o), freeCodeCamp.org. Start here
- [20 System Design Concepts Explained in 10 Minutes](https://www.youtube.com/watch?v=i53Gi_K3o7I), NeetCode. The vocabulary, in ten minutes
- [System Design Course – APIs, Databases, Caching, CDNs, Load Balancing & Production Infra](https://www.youtube.com/watch?v=C842vFY5kRo), freeCodeCamp.org. From one server to many. April 2026
- [System Design Architecture Patterns Full Course in 2 Hours [FREE]](https://www.youtube.com/watch?v=TnoW2ZrzUWI), Cloud X Berry. Patterns, including when not to use microservices

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | The best free syllabus | 381k | 2026-09-15 |
| [ByteByteGoHq/system-design-101](https://github.com/ByteByteGoHq/system-design-101) | Systems explained in pictures. Last updated 2025 | 92k | 2025-04-04 |
| [karanpratapsingh/system-design](https://github.com/karanpratapsingh/system-design) | A full written course | 48k | 2026-12-13 |
| [DovAmir/awesome-design-patterns](https://github.com/DovAmir/awesome-design-patterns) | Directory of patterns | 50k | 2026-12-23 |
| [mehdihadeli/awesome-software-architecture](https://github.com/mehdihadeli/awesome-software-architecture) | Articles and talks | 12k | 2026-11-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1968 | Edsger Dijkstra's work on structure begins the idea | [wikipedia.org](https://en.wikipedia.org/wiki/Software_architecture) |
| 1994 | "Design Patterns" is published | [wikipedia.org](https://en.wikipedia.org/wiki/Design_Patterns) |
| 2001 | The Agile Manifesto favours responding to change over following a plan | [agilemanifesto.org](https://agilemanifesto.org/) |
| 2003 | "Domain-Driven Design" is published | [wikipedia.org](https://en.wikipedia.org/wiki/Domain-driven_design) |
| 2014 | James Lewis and Martin Fowler describe microservices | [martinfowler.com](https://martinfowler.com/articles/microservices.html) |

## How it is adapting to AI

What the numbers say:

- More than 40% of GitHub pull requests started with an agent as of September 2026 ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** listing options, drawing a first diagram, arguing the other side of your decision.
- **Still your job:** the decision. Design mistakes are the opposite of easy to check: they show up months later. As agents write more code, clear boundaries matter more, because they limit how much one bad change can break.

## Official sources

- [C4 model](https://c4model.com/). A simple way to draw systems
- [Architectural Decision Records](https://adr.github.io/). Templates
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/). Patterns, useful on any cloud
- [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/). Questions to ask of a design

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[software-architect](https://roadmap.sh/software-architect), [software-design-architecture](https://roadmap.sh/software-design-architecture), [system-design](https://roadmap.sh/system-design), [api-design](https://roadmap.sh/api-design)
