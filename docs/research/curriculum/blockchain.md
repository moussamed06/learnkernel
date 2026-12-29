# Blockchain: everything to learn

The full list for the [Blockchain page](../fields/blockchain.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: what a blockchain is

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The idea | Learn | A shared record nobody owns | what is blockchain; blockchain structure; decentralization; decentralization vs trust; why it matters; basic blockchain operations |
| What it's for | Learn | Most problems don't need one. Know which do | applications and uses; applicability; payments; insurance; DeFi; DAOs; NFTs; cryptocurrencies |
| How it holds together | Learn | Read this before any code | cryptography; consensus protocols; mining and incentive models; blockchain forking; storage |
| Wallets | Learn | A wallet holds keys, not coins | cryptowallets, crypto wallets; crypto faucets |

## Ring 2: your first contract

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Solidity | Learn | The language for Ethereum and its relatives | smart contracts; Solidity; IDEs; ERC tokens |
| Git | Learn | Contracts are public. So is your history | version control systems; Git; repo hosting services: GitHub, GitLab, Bitbucket |
| Ethereum | Learn | Start with one chain | Ethereum; EVM-based blockchains; on-chain scaling |
| Contract tools | Learn | Pick Foundry or Hardhat. Not both | smart contract frameworks; Foundry; Hardhat; deployment |
| Old contract tools | Skip | Gone or unmaintained. See the changes below | Truffle; Brownie; web3.js |

## Ring 1: a working app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Testing | Learn | You can't patch it quietly later | unit tests; integration tests; code coverage; testing practices |
| Security | Learn | Bugs here cost real money | common threat vectors; source of randomness attacks; fuzz testing and static analysis; Slither; Echidna; OpenZeppelin; management platforms |
| Old security tools | Skip | No longer worth starting with | Manticore; MythX |
| The app around the contract | Learn | Mostly ordinary web development | dApps, decentralized applications; JavaScript; React; client libraries; ethers.js; architecture; maintenance |
| Other frontends and languages | Later | Only if you already use them | supporting languages: Python, Go; frontend frameworks: Vue, Angular |
| Talking to a node | Later | Rent one before you run one | node as a service; Alchemy; Infura; Quicknode; Moralis; client nodes: Geth, Besu, Nethermind |
| Outside data | Later | A contract can't see the outside world | oracles; oracle networks; Chainlink; hybrid smart contracts; decentralized storage |

## Ring 0: scale and other chains

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Running it | Learn | Launch day is the start | monitoring; upgrades; building for scale |
| Layer 2 | Later | Cheaper, and where many apps now live | L2 blockchains; Arbitrum; optimistic rollups and fraud proofs; zk rollups and zero knowledge proof; validium |
| Older scaling ideas | Later | Read once, for the history | state and payment channels; plasma; sidechains; Ethereum 2.0 |
| Other EVM chains | Later | Your Solidity mostly works here too | Polygon; Binance Smart Chain; Gnosis Chain; Avalanche; Fantom; Moonbeam / Moonriver |
| Chains with their own language | Later | A second ecosystem, after the first | Solana; Rust; TON; TVM-based chains; Everscale; Gosh; Venom; Vyper; Substrate; blockchain interoperability |
| Huobi Eco Chain | Skip | It isn't a place to start | Huobi Eco Chain |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Reentrancy and access control | Learn | The two mistakes to know by name | reentrancy; access control; checks before effects | [ethereum.org](https://ethereum.org/developers/docs/smart-contracts/security/) | 1 |
| Gas | Learn | Every line of your contract costs someone money | gas limits; storage costs; reading a gas report | [ethereum.org](https://ethereum.org/developers/docs/gas/) | 2 |
| Safe keys | Learn | Keys and people lose more than clever bugs do | hardware wallets; multisig; test keys only while learning | [castlelabs.io](https://castlelabs.io/research/crypto-hacks) | 2 |
| viem | Learn | The newer choice next to ethers.js | viem; wagmi; typed contracts | [viem.sh](https://viem.sh/) | 1 |
| Smart accounts | Later | Wallets without a scary secret phrase | account abstraction; ERC-4337; EIP-7702 | [eips.ethereum.org](https://eips.ethereum.org/EIPS/eip-7702) | 0 |
| Invariant tests | Later | State what must always be true, then attack it | invariants; handlers; fork tests | [getfoundry.sh](https://www.getfoundry.sh/forge/invariant-testing) | 0 |
| Reading the chain | Later | Contracts are bad at answering questions | events; block explorers; indexers | [ethereum.org](https://ethereum.org/developers/docs/data-and-analytics/) | 1 |
| Transaction order | Later | Others see your trade before it lands | MEV; sandwich attacks | [ethereum.org](https://ethereum.org/developers/docs/mev/) | 0 |
| The law | Later | Rules differ by country. Check yours | token rules; MiCA in the EU | [esma.europa.eu](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) | 0 |

## Changed since the roadmap

- Truffle and Ganache were shut down. Use Foundry or Hardhat 3 ([Truffle](https://archive.trufflesuite.com/)).
- web3.js is archived. Use viem or ethers.js ([repository](https://github.com/web3/web3.js)).
- Brownie is no longer actively maintained ([docs](https://eth-brownie.readthedocs.io/en/latest/)).
- MythX closed ([notice](https://mythx.io/sunset)), and Manticore is archived ([repository](https://github.com/trailofbits/manticore)).
- Fantom moved to a new chain, Sonic ([Sonic Labs](https://www.soniclabs.com/blog/sonics-successful-network-migration-what-this-means-for-fantom-opera)).
- Substrate is now part of the Polkadot SDK ([docs](https://docs.polkadot.com/)).

## Where the topics come from

Topic names were checked against the [roadmap.sh blockchain roadmap](https://roadmap.sh/blockchain), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
