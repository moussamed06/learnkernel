# Blockchain

You write small programs that hold money and that nobody can quietly change.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/blockchain.md)

**Learn on test networks, where coins are free. Nothing here is advice to buy any.**

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Explain what a blockchain does, and what it doesn't | Test coins, sent between two wallets you made |
| Ring 2 | Write a small contract in Solidity | A ticket contract on a test network |
| Ring 1 | Test it and connect a page | A page where friends claim a ticket |
| Ring 0 | Find the holes before a thief does | Your own contract, attacked by you, with a report |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| JavaScript | Learn | 62.0% (languages) | Contracts need a page, and often tests |
| Solidity | Learn | 0.8% (languages) | The usual language for Ethereum contracts. A small field |
| Foundry or Hardhat 3 | Learn | - | To test contracts on your own computer |
| A test network | Learn | - | Real practice with coins that are worth nothing |
| OpenZeppelin Contracts | Later | - | Reviewed building blocks, once you can read them |
| Slither | Later | - | Finds common mistakes in Solidity |
| Rust with Anchor | Later | 18.0% for Rust (languages) | For Solana. Learn one chain first |
| Truffle | Skip | - | Its repository is archived. Old tutorials still use it |

## Languages

- [JavaScript](../languages/javascript.md). First
- [TypeScript](../languages/typescript.md). Second. Most page libraries use it
- [Rust](../languages/rust.md). Only if you choose Solana

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [argotorg/solidity](https://github.com/argotorg/solidity) | The language most Ethereum contracts use | 26k | 2026-12-23 |
| [foundry-rs/foundry](https://github.com/foundry-rs/foundry) | Test contracts with tests written in Solidity | 11k | 2026-12-28 |
| [NomicFoundation/hardhat](https://github.com/NomicFoundation/hardhat) | Test and deploy contracts with TypeScript | 8.5k | 2026-12-28 |
| [OpenZeppelin/openzeppelin-contracts](https://github.com/OpenZeppelin/openzeppelin-contracts) | Reviewed contracts to build on | 27k | 2026-12-25 |
| [wevm/viem](https://github.com/wevm/viem) | Connects your code to a chain | 3.6k | 2026-12-29 |
| [wevm/wagmi](https://github.com/wevm/wagmi) | Wallet and contract hooks for React | 6.8k | 2026-12-17 |
| [ethers-io/ethers.js](https://github.com/ethers-io/ethers.js) | The older, widely used client library | 8.7k | 2026-12-11 |
| [remix-project-org/remix-project](https://github.com/remix-project-org/remix-project) | Write and try contracts in the browser | 3.1k | 2026-12-24 |
| [crytic/slither](https://github.com/crytic/slither) | Scans Solidity for known mistakes | 6.4k | 2026-12-24 |
| [crytic/echidna](https://github.com/crytic/echidna) | Throws random inputs at your rules | 3.2k | 2026-12-27 |
| [vyperlang/vyper](https://github.com/vyperlang/vyper) | Python-like language for contracts | 5.2k | 2026-12-23 |
| [ApeWorX/web3.py](https://github.com/ApeWorX/web3.py) | Talk to Ethereum from Python | 5.5k | 2026-12-15 |
| [otter-sec/anchor](https://github.com/otter-sec/anchor) | The usual framework for Solana programs | 5.2k | 2026-12-26 |
| [argotorg/sourcify](https://github.com/argotorg/sourcify) | Checks source code matches a deployed contract | 970 | 2026-12-23 |

## Free courses

- [Blockchain Basics, Cyfrin Updraft](https://updraft.cyfrin.io/courses/blockchain-basics) †. Starts from zero, with test coins only
- [Bitcoin and Cryptocurrency Technologies, Princeton](https://www.coursera.org/learn/cryptocurrency). University lectures on how it works, free
- [Speedrun Ethereum, BuidlGuidl](https://speedrunethereum.com/). Small projects, one after another
- [Alchemy University, Alchemy](https://university.alchemy.com/). Free lessons and projects in the browser
- [Learn about Ethereum, ethereum.org](https://ethereum.org/learn/). Plain explanations, in a sensible order
- [Ethernaut, OpenZeppelin](https://ethernaut.openzeppelin.com/). Break practice contracts, legally
- [Damn Vulnerable DeFi, The Red Guild](https://www.damnvulnerabledefi.xyz/). Harder security puzzles for later

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Blockchain Specialization, University at Buffalo](https://www.coursera.org/specializations/blockchain) | Four courses, more theory | $59/month (Coursera Plus) | [coursera.org](https://www.coursera.org/courseraplus) |
| [Blockchain Developer Bootcamp, Zero To Mastery](https://zerotomastery.io/courses/blockchain-developer-bootcamp/) | One path with projects | $149 | [zerotomastery.io](https://zerotomastery.io/courses/blockchain-developer-bootcamp/) |
| [Advanced Solidity and DeFi Bootcamp, RareSkills](https://www.rareskills.io/solidity-bootcamp) | Mentored, only after you know Solidity | $1,950 a month for 3 months | [rareskills.io](https://www.rareskills.io/solidity-bootcamp) |

## Books

- [Mastering Ethereum, 2nd edition, Antonopoulos, Wood and others](https://masteringethereum.xyz/). How Ethereum works, read online. Free to read
- [Bitcoin and Cryptocurrency Technologies, Narayanan and others](https://bitcoinbook.cs.princeton.edu/). Clear theory, with a free draft. Free to read
- [Mastering Bitcoin, Antonopoulos and Harding](https://github.com/bitcoinbook/bitcoinbook). Keys, transactions and blocks in depth. Free to read
- [The RareSkills Book of Zero Knowledge, RareSkills](https://rareskills.io/zk-book). For later: the maths behind zk proofs. Free to read

## YouTube

- [How does a blockchain work - Simply Explained](https://www.youtube.com/watch?v=SSo_EIwHSd4), Simply Explained. Six minutes, no maths
- [Blockchain 101 - A Visual Demo](https://www.youtube.com/watch?v=_160oMzblY8), Anders Brownworth. See hashes and blocks change live
- [Blockchain 101 - Part 2 - Public / Private Keys and Signing](https://www.youtube.com/watch?v=xIDL_akeras), Anders Brownworth. Then keys and signatures, shown the same way
- [But how does bitcoin actually work?](https://www.youtube.com/watch?v=bBC-nXj3Ng4), 3Blue1Brown. How it really works underneath
- [Learn Solidity, Blockchain Development, & Smart Contracts | Powered By AI - Full Course (0 - 6)](https://www.youtube.com/watch?v=umepbfKp5rI), Patrick Collins. Then code, in a long course
- [Introduction | Testing with Foundry](https://www.youtube.com/watch?v=tgs5q-GJmg4), Smart Contract Programmer. Short lessons on testing contracts
- [Smart Contract Audits, Security, and DeFi FULL Course | Learn smart contract auditing](https://www.youtube.com/watch?v=pUWmJ86X_do), Patrick Collins. Security, after you can write contracts

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [AmazingAng/WTF-Solidity](https://github.com/AmazingAng/WTF-Solidity) | Short Solidity lessons | 14k | 2026-11-25 |
| [Cyfrin/foundry-full-course-cu](https://github.com/Cyfrin/foundry-full-course-cu) | Code for the Cyfrin Foundry course | 5.9k | 2026-07-08 |
| [scaffold-eth/scaffold-eth-2](https://github.com/scaffold-eth/scaffold-eth-2) | A working app to change | 2.1k | 2026-12-23 |
| [scaffold-eth/se-2-challenges](https://github.com/scaffold-eth/se-2-challenges) | Small builds, one idea each | 216 | 2026-12-24 |
| [OpenZeppelin/ethernaut](https://github.com/OpenZeppelin/ethernaut) | Puzzle contracts to break on test networks | 2.4k | 2026-12-24 |
| [theredguild/damn-vulnerable-defi](https://github.com/theredguild/damn-vulnerable-defi) | Contracts made to be attacked | 1.4k | 2025-03-21 |
| [crytic/building-secure-contracts](https://github.com/crytic/building-secure-contracts) | Security checklists and testing tutorials | 2.5k | 2026-10-22 |
| [solana-foundation/program-examples](https://github.com/solana-foundation/program-examples) | Example Solana programs to read | 1.4k | 2026-12-21 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2008 | The Bitcoin white paper is posted to a mailing list | [wikipedia.org](https://en.wikipedia.org/wiki/Bitcoin) |
| 2009 | The Bitcoin network is created | [wikipedia.org](https://en.wikipedia.org/wiki/Bitcoin) |
| 2014 | Gavin Wood proposes Solidity | [wikipedia.org](https://en.wikipedia.org/wiki/Solidity) |
| 2015 | Ethereum's first live version, Frontier, starts | [ethereum.org](https://ethereum.org/history/) |
| 2016 | Ethereum forks after The DAO contract is drained | [ethereum.org](https://ethereum.org/history/) |
| 2020 | Ethereum's Beacon Chain starts, using staking | [ethereum.org](https://ethereum.org/history/) |
| 2022 | Ethereum stops mining and moves to proof of stake | [ethereum.org](https://ethereum.org/roadmap/merge/) |
| 2024 | Ethereum runs the Dencun upgrade | [ethereum.org](https://ethereum.org/history/) |
| 2025 | Ethereum runs the Pectra upgrade | [ethereum.org](https://ethereum.org/history/) |
| 2026 | The date OpenZeppelin set for closing its hosted Defender platform, July 1. Its open source tools go on | [openzeppelin.com](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) |
| 2026 | Solidity 0.9.0 is released | [soliditylang.org](https://www.soliditylang.org/blog/) |
| 2026 | Chainalysis counts a record $10 billion in crypto theft | [chainalysis.com](https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds) |

## How it is adapting to AI

What the numbers say:

- In tests published in 2025, AI agents built exploits on past contracts worth $4.6 million in simulated funds ([source](https://red.anthropic.com/2025/smart-contracts/)).
- In OpenAI’s own 2026 test, EVMbench, its GPT-5.3-Codex scored 71.0% at exploiting known contract bugs. The older GPT-5 scored 33.3% ([source](https://openai.com/index/introducing-evmbench)).
- A 2026 study found agents could detect up to 65% of the flaws behind real incidents, but none carried out a whole attack ([source](https://arxiv.org/abs/2603.10795)).
- Chainalysis saw recorded compromises rise from about two a week to over four in 2026, and says AI may contribute ([source](https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds)).

Our view:

- **AI helps with:** explaining a contract line by line, drafting tests, spotting common mistakes.
- **Still your job:** security. A contract is hard to change once it is live, and stolen money rarely comes back.

## Official sources

- [Ethereum developer documentation](https://ethereum.org/developers/docs/). Start with the introduction
- [Solidity documentation](https://docs.soliditylang.org/en/latest/). The language, from its makers
- [Foundry documentation](https://getfoundry.sh/). How to build and test
- [Hardhat 3 documentation](https://hardhat.org/docs). The TypeScript choice
- [OpenZeppelin Contracts documentation](https://docs.openzeppelin.com/contracts/5.x/). How to use the reviewed contracts
- [Ethereum Improvement Proposals](https://eips.ethereum.org/). The written standards
- [Blockchain Technology Overview, NIST IR 8202](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf). Neutral overview, including when not to use one
- [OWASP Smart Contract Top 10](https://scs.owasp.org/sctop10/). The most common contract risks
- [MiCA, European Securities and Markets Authority](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica). The EU rules, from the regulator

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/blockchain.md).

[blockchain](https://roadmap.sh/blockchain)

† The site blocks automated checks, so open this link by hand before publishing.
