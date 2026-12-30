# AI red teaming: everything to learn

The full list for the [Red teaming page](../fields/red-teaming.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

This list is about attacking AI systems. The page also covers ordinary networks and websites.

## Ring 3: what you are testing

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Why it exists | Learn | You attack an AI system with permission, so someone else can't without it | why red team AI systems; the role of red teams; AI security fundamentals; introduction |
| Rules first | Learn | Without written permission it's just hacking | ethical considerations; responsible disclosure |
| Security basics | Learn | AI systems are still ordinary systems | confidentiality, integrity, availability; threat modeling; risk management; vulnerability assessment; cybersecurity principles |
| AI basics | Learn | Know what a model does before you break it | neural networks; generative models; large language models; prompt engineering |
| Machine learning types | Later | Useful words. You won't train much | supervised learning; unsupervised learning; reinforcement learning |

## Ring 2: attacks on the prompt

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Prompt hacking | Learn | The most common way in | direct prompt injection; indirect prompt injection; jailbreak techniques; safety filter bypasses |
| Countermeasures | Learn | You can't test a defence you don't understand | countermeasures; defense strategies; robust model design; adversarial training |
| First practice | Learn | Practise where it's allowed | lab environments; CTF challenges; testing platforms; LLM security testing |

## Ring 1: attacks on the model and the system

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Attacks on the model | Learn | What leaks, and what can be bent | adversarial examples; data poisoning; model inversion; model extraction; model manipulation; model weight stealing; model vulnerabilities; unauthorized access |
| Attacks on the system around it | Learn | Often the easier target | code injection; remote code execution; insecure deserialization; API protection; authentication; infrastructure security; system security |
| Ways to test | Learn | Decide what you know before you start | black box testing; white box testing; grey box testing; automated vs manual; continuous testing; testing methodologies |
| Agents | Learn | A tricked chatbot talks. A tricked agent acts | agentic AI security |

## Ring 0: do it as a job

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Tools | Learn | Learn one well, then write your own | tools and frameworks; custom testing scripts; benchmark datasets; reporting tools; monitoring solutions; continuous monitoring |
| Real work | Learn | Practice that looks like the job | red team simulations; real-world applications; practical experience |
| Certificates | Later | After you have findings to show | specialized courses; industry credentials; certifications; professional development |
| Staying current | Later | This field changes monthly | conferences; research groups; forums; community engagement; research opportunities; emerging threats; advanced techniques; future directions; industry standards |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Shared lists of attacks | Learn | So your report uses words others know | OWASP Top 10 for LLM apps; excessive agency; system prompt leakage | [genai.owasp.org](https://genai.owasp.org/llm-top-10/) | 3 |
| Tools that lie to agents | Learn | A tool description can hide an instruction | MCP tool poisoning; tool shadowing; least privilege; human approval | [owasp.github.io](https://owasp.github.io/DevSecOpsGuideline/2-Process/2-4-Test/2-4-6-AI-LLM-Application-Security-Testing) | 1 |
| Attacks over many messages | Learn | One polite question at a time | Crescendo; tree of attacks; multi-turn testing | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest) | 2 |
| Judging the result | Learn | Decide what counts as a break before you start | scorers; false alarms; repeat runs; checking by hand | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest) | 2 |
| Search and memory attacks | Later | The poisoned page your chatbot reads | RAG poisoning; vector and embedding weaknesses | [genai.owasp.org](https://genai.owasp.org/llm-top-10/) | 1 |
| More than text | Later | An image can carry an instruction | images; audio; files | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest/red-teaming/red-teaming) | 1 |
| A standard for the vocabulary | Later | Free from NIST, and dry | adversarial machine learning terms; attack stages | [csrc.nist.gov](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh ai-red-teaming roadmap](https://roadmap.sh/ai-red-teaming), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
