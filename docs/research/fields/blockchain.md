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
| [argotorg/solidity](https://github.com/argotorg/solidity) | The language itself | 26k | 2026-12-23 |
| [foundry-rs/foundry](https://github.com/foundry-rs/foundry) | Tests contracts, written in Solidity | 11k | 2026-12-28 |
| [NomicFoundation/hardhat](https://github.com/NomicFoundation/hardhat) | Tests contracts, written in TypeScript | 8.5k | 2026-12-28 |
| [OpenZeppelin/openzeppelin-contracts](https://github.com/OpenZeppelin/openzeppelin-contracts) | Reviewed contracts to build on | 27k | 2026-12-25 |
| [wevm/viem](https://github.com/wevm/viem) | Connects a page to a contract | 3.6k | 2026-12-29 |
| [ethers-io/ethers.js](https://github.com/ethers-io/ethers.js) | The older choice for the same job | 8.7k | 2026-12-11 |
| [crytic/slither](https://github.com/crytic/slither) | Looks for known mistakes | 6.4k | 2026-12-24 |

## Free courses

- [CryptoZombies](https://cryptozombies.io/). Easiest to start today, in the browser
- [Speedrun Ethereum](https://speedrunethereum.com/learn-solidity). Small projects, one after another
- [Cyfrin Updraft](https://updraft.cyfrin.io/courses) †. The longest path, from first contract to security
- [Ethernaut, OpenZeppelin](https://ethernaut.openzeppelin.com/). Break broken contracts, legally
- [Damn Vulnerable DeFi](https://www.damnvulnerabledefi.xyz/). The same, much harder

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Blockchain Specialization, University at Buffalo](https://www.coursera.org/specializations/blockchain) | Four courses, more theory | Coursera Plus subscription | [coursera.org](https://www.coursera.org/specializations/blockchain) |
| [Blockchain Developer Bootcamp, Zero to Mastery](https://zerotomastery.io/courses/blockchain-developer-bootcamp/) | One path with projects | $149 | [onlinecourseing.com](https://onlinecourseing.com/best-blockchain-courses) |

## YouTube

- [How does a blockchain work - Simply Explained](https://www.youtube.com/watch?v=SSo_EIwHSd4), Simply Explained. Six minutes, no maths
- [But how does bitcoin actually work?](https://www.youtube.com/watch?v=bBC-nXj3Ng4), 3Blue1Brown. Then how it really works
- [Learn Solidity, Blockchain Development, & Smart Contracts - Powered By AI - Full Course (0 - 6)](https://www.youtube.com/watch?v=umepbfKp5rI), Patrick Collins. Then code. A long course

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [ethereumbook/ethereumbook](https://github.com/ethereumbook/ethereumbook) | Mastering Ethereum, a full book | 22k | 2026-12-06 |
| [AmazingAng/WTF-Solidity](https://github.com/AmazingAng/WTF-Solidity) | Short Solidity lessons | 14k | 2026-11-25 |
| [Cyfrin/foundry-full-course-cu](https://github.com/Cyfrin/foundry-full-course-cu) | Code for the Cyfrin course | 5.9k | 2026-07-08 |
| [scaffold-eth/scaffold-eth-2](https://github.com/scaffold-eth/scaffold-eth-2) | A working app to change | 2.1k | 2026-12-23 |
| [theredguild/damn-vulnerable-defi](https://github.com/theredguild/damn-vulnerable-defi) | Contracts made to be attacked | 1.4k | 2025-03-21 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2009 | The Bitcoin network starts | [wikipedia.org](https://en.wikipedia.org/wiki/Bitcoin) |
| 2014 | Solidity first appears | [wikipedia.org](https://en.wikipedia.org/wiki/Solidity) |
| 2015 | Ethereum goes live | [wikipedia.org](https://en.wikipedia.org/wiki/Ethereum) |
| 2022 | Ethereum stops mining and moves to proof of stake | [ethereum.org](https://ethereum.org/roadmap/merge/) |
| 2026 | More than $10 billion is stolen across crypto from January to early December | [chainalysis.com](https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds) |
| 2026 | Solidity 0.9.0 is released | [soliditylang.org](https://www.soliditylang.org/blog/) |

## How it is adapting to AI

What the numbers say:

- In tests, AI agents built attacks on past contracts worth $4.6 million ([source](https://red.anthropic.com/2025/smart-contracts/)).
- 24,025 developers built on Ethereum and related chains in November 2026, 4% fewer than a year before ([source](https://blockchaindeveloper.report/blog/ethereum-evm-developer-report-december-2026)).

Our view:

- **AI helps with:** explaining a contract line by line, drafting tests, spotting common mistakes.
- **Still your job:** security. A contract is hard to change once it is live, and stolen money rarely comes back.

## Official sources

- [Ethereum developer documentation](https://ethereum.org/developers/docs/). Start with the introduction
- [Solidity documentation](https://docs.soliditylang.org/en/latest/)
- [Foundry](https://www.getfoundry.sh/)
- [Hardhat 3](https://hardhat.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/)

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/blockchain.md).

[blockchain](https://roadmap.sh/blockchain)

† The site blocks automated checks, so open this link by hand before publishing.
