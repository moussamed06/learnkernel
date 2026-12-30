# AI red teaming: everything to learn

The full list for the [Red teaming page](../fields/red-teaming.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

This list is about attacking AI systems. The page also covers ordinary networks and websites.

## Ring 3: what you are testing

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Why it exists | Learn | You attack an AI system with permission, so someone else can't without it | [why red team AI systems](https://huggingface.co/blog/red-teaming); [the role of red teams](https://www.microsoft.com/en-us/security/blog/2023/08/07/microsoft-ai-red-team-building-future-of-safer-ai/); [AI security fundamentals](https://learn.microsoft.com/en-us/training/paths/ai-security-fundamentals/); [introduction](https://learn.microsoft.com/en-us/training/modules/introduction-ai-security-testing/1-what-is-ai-red-teaming) |
| Rules first | Learn | Without written permission it's just hacking | [ethical considerations](https://www.microsoft.com/en-us/msrc/pentest-rules-of-engagement); [responsible disclosure](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html) |
| Security basics | Learn | AI systems are still ordinary systems | [confidentiality, integrity, availability](https://www.freecodecamp.org/news/the-cia-triad-confidentiality-integrity-and-availability-explained/); [threat modeling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html); [risk management](https://www.ncsc.gov.uk/collection/risk-management); [vulnerability assessment](https://www.ncsc.gov.uk/guidance/vulnerability-scanning-tools-and-services); [cybersecurity principles](https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics) |
| AI basics | Learn | Know what a model does before you break it | [neural networks](https://developers.google.com/machine-learning/crash-course/neural-networks); [generative models](https://developers.google.com/machine-learning/gan/generative); [large language models](https://developers.google.com/machine-learning/resources/intro-llms); [prompt engineering](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) |
| Machine learning types | Later | Useful words. You won't train much | [supervised learning](https://developers.google.com/machine-learning/intro-to-ml/supervised); [unsupervised learning](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml); [reinforcement learning](https://huggingface.co/learn/deep-rl-course/unit1/introduction) |

## Ring 2: attacks on the prompt

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Prompt hacking | Learn | The most common way in | [direct prompt injection](https://owaspai.org/docs/2_threats_through_use/#221-direct-prompt-injection); [indirect prompt injection](https://owaspai.org/docs/2_threats_through_use/#222-indirect-prompt-injection); [jailbreak techniques](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks); [safety filter bypasses](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-filter-prompt-shields) |
| Countermeasures | Learn | You can't test a defence you don't understand | [countermeasures](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html); [defense strategies](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development); [robust model design](https://owaspai.org/docs/2_threats_through_use/#evasion-robust-model); [adversarial training](https://owaspai.org/docs/2_threats_through_use/#train-adversarial) |
| First practice | Learn | Practise where it's allowed | [lab environments](https://github.com/microsoft/AI-Red-Teaming-Playground-Labs); [CTF challenges](https://owasp-finbot-ctf.org/); [testing platforms](https://inspect.aisi.org.uk/); [LLM security testing](https://portswigger.net/web-security/llm-attacks) |

## Ring 1: attacks on the model and the system

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Attacks on the model | Learn | What leaks, and what can be bent | [adversarial examples](https://owaspai.org/docs/2_threats_through_use/#21-evasion); [data poisoning](https://genai.owasp.org/llm2026/llm052026-data-and-model-poisoning/); [model inversion](https://owaspai.org/docs/2_threats_through_use/#232-model-inversion-and-membership-inference); [model extraction](https://owaspai.org/docs/2_threats_through_use/#24-model-exfiltration); [model manipulation](https://owaspai.org/docs/3_development_time_threats/#31-broad-model-poisoning-development-time); [model weight stealing](https://www.rand.org/pubs/research_reports/RRA2849-1.html); [model vulnerabilities](https://learn.microsoft.com/en-us/security/engineering/failure-modes-in-machine-learning); [unauthorized access](https://portswigger.net/web-security/access-control) |
| Attacks on the system around it | Learn | Often the easier target | [code injection](https://owasp.org/www-community/attacks/Code_Injection); [remote code execution](https://portswigger.net/web-security/os-command-injection); [insecure deserialization](https://portswigger.net/web-security/deserialization); [API protection](https://portswigger.net/web-security/api-testing); [authentication](https://portswigger.net/web-security/authentication); [infrastructure security](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development/guidelines/secure-deployment); [system security](https://owaspai.org/docs/4_runtime_application_security_threats/) |
| Ways to test | Learn | Decide what you know before you start | [black box testing](https://csrc.nist.gov/glossary/term/black_box_testing); [white box testing](https://csrc.nist.gov/glossary/term/white_box_testing); [grey box testing](https://csrc.nist.gov/glossary/term/gray_box_testing); [automated vs manual](https://microsoft.github.io/PyRIT/latest/red-teaming/red-teaming); [continuous testing](https://www.promptfoo.dev/docs/integrations/ci-cd/); [testing methodologies](https://owaspai.org/docs/5_testing/#53-ai-security-testing-strategies) |
| Agents | Learn | A tricked chatbot talks. A tricked agent acts | [agentic AI security](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) |

## Ring 0: do it as a job

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Tools | Learn | Learn one well, then write your own | [tools and frameworks](https://owaspai.org/docs/5_testing/#55-red-teaming-tools-for-ai-and-genai); [custom testing scripts](https://reference.garak.ai/en/latest/extending.html); [benchmark datasets](https://mlcommons.org/benchmarks/ailuminate/); [reporting tools](https://reference.garak.ai/en/latest/reporting.html); [monitoring solutions](https://cheatsheetseries.owasp.org/cheatsheets/Secure_AI_Model_Ops_Cheat_Sheet.html); [continuous monitoring](https://csrc.nist.gov/pubs/sp/800/137/final) |
| Real work | Learn | Practice that looks like the job | [red team simulations](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/red-teaming); [real-world applications](https://www.microsoft.com/en-us/security/blog/2025/01/13/3-takeaways-from-red-teaming-100-generative-ai-products/); [practical experience](https://portswigger.net/web-security/llm-attacks) |
| Certificates | Later | After you have findings to show | [specialized courses](https://learn.microsoft.com/en-us/security/ai-red-team/training); [industry credentials](https://www.comptia.org/en-us/certifications/secai/); [certifications](https://www.offsec.com/courses/ai-300/); [professional development](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center) |
| Staying current | Later | This field changes monthly | [conferences](https://aivillage.org/); [research groups](https://red.anthropic.com/); [forums](https://owasp.org/slack/invite); [community engagement](https://genai.owasp.org/contribute/); [research opportunities](https://www.matsprogram.org/); [emerging threats](https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/); [advanced techniques](https://arxiv.org/abs/2501.07238); [future directions](https://internationalaisafetyreport.org/); [industry standards](https://www.nist.gov/itl/ai-risk-management-framework) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Shared lists of attacks | Learn | So your report uses words others know | [OWASP Top 10 for LLM apps](https://genai.owasp.org/llm-top-10/); [excessive agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/); [system prompt leakage](https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/) | [genai.owasp.org](https://genai.owasp.org/llm-top-10/) | 3 |
| Tools that lie to agents | Learn | A tool description can hide an instruction | [MCP tool poisoning](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html); [tool shadowing](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html); [least privilege](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html); [human approval](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | [owasp.github.io](https://owasp.github.io/DevSecOpsGuideline/2-Process/2-4-Test/2-4-6-AI-LLM-Application-Security-Testing) | 1 |
| Attacks over many messages | Learn | One polite question at a time | [Crescendo](https://www.microsoft.com/en-us/security/blog/2024/04/11/how-microsoft-discovers-and-mitigates-evolving-attacks-against-ai-guardrails/); [tree of attacks](https://www.promptfoo.dev/docs/red-team/strategies/tree/); [multi-turn testing](https://www.promptfoo.dev/docs/red-team/strategies/multi-turn/) | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest) | 2 |
| Judging the result | Learn | Decide what counts as a break before you start | [scorers](https://microsoft.github.io/PyRIT/latest/code/scoring/scoring); [false alarms](https://developers.google.com/machine-learning/crash-course/classification/thresholding); [repeat runs](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents); [checking by hand](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest) | 2 |
| Search and memory attacks | Later | The poisoned page your chatbot reads | [RAG poisoning](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html); [vector and embedding weaknesses](https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/) | [genai.owasp.org](https://genai.owasp.org/llm-top-10/) | 1 |
| More than text | Later | An image can carry an instruction | [images](https://www.promptfoo.dev/docs/red-team/strategies/image/); [audio](https://www.promptfoo.dev/docs/red-team/strategies/audio/); [files](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) | [microsoft.github.io](https://microsoft.github.io/PyRIT/latest/red-teaming/red-teaming) | 1 |
| A standard for the vocabulary | Later | Free from NIST, and dry | [adversarial machine learning terms](https://csrc.nist.gov/pubs/ai/100/2/e2025/final); [attack stages](https://atlas.mitre.org/) | [csrc.nist.gov](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) | 0 |
| Borrowed models and packages | Learn | A downloaded model can carry someone else's problem | model supply chain; unsafe model files; checking where a model came from | [genai.owasp.org](https://genai.owasp.org/llm2026/llm042026-supply-chain/) | 1 |
| Leaks of private data | Learn | Models can repeat things they should keep private | sensitive information disclosure; membership inference; test data with fake secrets | [genai.owasp.org](https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/) | 2 |
| Unchecked model output | Learn | Treat what the model says as untrusted input | improper output handling; output encoding; validation before actions | [genai.owasp.org](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/) | 1 |
| A risk list for agents | Learn | Agents have their own list of common risks | OWASP Top 10 for Agentic Applications; agent goal hijack; memory poisoning | [genai.owasp.org](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) | 1 |
| Keeping agents boxed in | Learn | Limit the damage when an agent gets tricked | agent escape; sandboxing; network limits | [owaspai.org](https://owaspai.org/docs/4_runtime_application_security_threats/) | 1 |
| Runtime filters | Learn | Test the filter in front of the model too | input filters; output filters; prompt shields | [learn.microsoft.com](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/content-filter-prompt-shields) | 2 |
| Runaway cost attacks | Later | Endless requests can drain money or copy a model | unbounded consumption; rate limits; spending caps | [genai.owasp.org](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/) | 1 |
| Laws that require testing | Later | Some model makers must test by law | EU AI Act Article 55; documented adversarial testing | [ai-act-service-desk.ec.europa.eu](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-55) | 0 |

## Changed since the roadmap

- OWASP's 2026 list has a new name for system prompt leakage: hidden context exposure ([OWASP](https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/)).

## Where the topics come from

Topic names were checked against the [roadmap.sh ai-red-teaming roadmap](https://roadmap.sh/ai-red-teaming), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
