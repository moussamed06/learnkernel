# Backend: everything to learn

The full list for the [Backend page](../fields/backend.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: run your first program

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| How the web works | Learn | What a server is answering | how the internet works; HTTP; domain names; hosting; DNS; browsers |
| One language | Learn | Pick one. Python or JavaScript if you are unsure | JavaScript; Python; Go; Java; C#; PHP; Ruby; Rust |
| Version control | Learn | Undo, history and teamwork | Git; repo hosting on GitHub, GitLab or Bitbucket |

## Ring 2: keep data

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Relational databases | Learn | Tables and SQL | PostgreSQL (our pick); MySQL; MariaDB; MS SQL; Oracle; SQLite |
| More about databases | Learn | What breaks once there is real data | transactions; ACID; normalization; indexes; the N+1 problem; ORMs; migrations; failure modes; profiling performance |

## Ring 1: build an api

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| APIs | Learn | How programs talk to each other | REST; JSON APIs; OpenAPI specs; HATEOAS; GraphQL; gRPC; SOAP, mostly in older systems |
| Authentication | Learn | Who is calling | cookie-based auth; token authentication; JWT; OAuth; OpenID; SAML; basic authentication |
| Web security | Learn | Do this before you go live | HTTPS; SSL/TLS; CORS; CSP; OWASP risks; server security; API security best practices |
| Hashing | Learn | Storing passwords safely | bcrypt and scrypt for passwords; SHA for checking files; MD5, only to recognise it |
| Testing | Learn | Proof that it still works | unit testing; integration testing; functional testing |
| Caching | Later | When something is measurably slow | Redis; Memcached; server side; client side; CDN |

## Ring 0: run it for real

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Web servers | Learn | What stands in front of your app | Nginx; Caddy; Apache; MS IIS |
| Containers | Learn | The same app on every machine | Docker; containerization vs virtualization; LXC; Kubernetes, much later |
| CI / CD | Learn | Test and release on every push | continuous integration; continuous delivery; basic infrastructure knowledge |
| Observability | Learn | Know what broke before users tell you | instrumentation; metrics and logging; monitoring; telemetry |
| Design principles | Later | Once you have code worth organising | GOF design patterns; Domain Driven Design; Test Driven Development; CQRS; Event Sourcing |
| Architectural patterns | Later | Start with one app. Split only with a reason | monolithic apps; microservices; SOA; serverless; service mesh; Twelve Factor Apps |
| NoSQL databases | Later | When tables don't fit | document DBs: MongoDB, CouchDB; key-value: Redis, DynamoDB; realtime: Firebase, RethinkDB; time series: Influx DB, TimeScale; column DBs: Cassandra, HBase; graph DBs: Neo4j, AWS Neptune |
| Search and messages | Later | Finding text, and passing work between services | Elasticsearch; Solr; RabbitMQ; Kafka; message brokers; search engines |
| Real-time data | Later | Updates without refreshing | WebSockets; Server-Sent Events; long polling; short polling |
| Scaling | Later | When one server is not enough | types of scaling; data replication; sharding strategies; CAP theorem; migration strategies |
| Staying up | Later | Failing a little instead of completely | graceful degradation; throttling; backpressure; loadshifting; circuit breaker; mitigation strategies |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source |
| --- | --- | --- | --- | --- |
| Safe retries | Learn | The network will fail. Nobody should pay twice | timeouts; retries with backoff; idempotency keys | [docs.stripe.com](https://docs.stripe.com/api/idempotent_requests) |
| Background jobs | Learn | Slow work that must not block a request | job queues; scheduled jobs; dead-letter queues; webhooks | [docs.bullmq.io](https://docs.bullmq.io/) |
| Authorization | Learn | Logged in is not the same as allowed | checking who owns each record; roles; least privilege | [owasp.org](https://owasp.org/Top10/2025/) |
| Dependencies | Learn | Most of your code was written by strangers | supply chain attacks; lock files; dependency scanning; secrets out of the code | [owasp.org](https://owasp.org/Top10/2025/) |
| Rate limiting and pagination | Learn | So one client can't take everything | rate limiting; pagination; API versioning | [owasp.org](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) |
| Passkeys | Later | Logging in without a password | passkeys; WebAuthn | [fidoalliance.org](https://fidoalliance.org/passkeys/) |

## Where the topics come from

Topic names were checked against the [roadmap.sh backend roadmap](https://roadmap.sh/backend), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
