# Blockchain: everything to learn

The full list for the [Blockchain page](../fields/blockchain.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: what a blockchain is

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The idea | Learn | A shared record nobody owns | [what is blockchain](https://ethereum.org/developers/docs/intro-to-ethereum/); [blockchain structure](https://ethereum.org/developers/docs/blocks/); [decentralization](https://ethereum.org/developers/docs/web2-vs-web3/); [decentralization vs trust](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf); [why it matters](https://ethereum.org/use-cases/); [basic blockchain operations](https://ethereum.org/developers/docs/transactions/) |
| What it's for | Learn | Most problems don't need one. Know which do | [applications and uses](https://ethereum.org/use-cases/); [applicability](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf); [payments](https://ethereum.org/payments/); [insurance](https://stripe.com/resources/more/how-smart-contract-insurance-works); [DeFi](https://ethereum.org/defi/); [DAOs](https://ethereum.org/dao/); [NFTs](https://ethereum.org/nft/); [cryptocurrencies](https://ethereum.org/developers/docs/intro-to-ether/) |
| How it holds together | Learn | Read this before any code | [cryptography](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf); [consensus protocols](https://ethereum.org/developers/docs/consensus-mechanisms/); [mining and incentive models](https://ethereum.org/developers/docs/consensus-mechanisms/pow/mining/); [blockchain forking](https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf); [storage](https://ethereum.org/developers/docs/storage/) |
| Wallets | Learn | A wallet holds keys, not coins | [cryptowallets, crypto wallets](https://ethereum.org/wallets/); [crypto faucets](https://ethereum.org/developers/docs/networks/) |

## Ring 2: your first contract

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Solidity | Learn | The language for Ethereum and its relatives | [smart contracts](https://ethereum.org/developers/docs/smart-contracts/); [Solidity](https://docs.soliditylang.org/en/latest/introduction-to-smart-contracts.html); [IDEs](https://ethereum.org/developers/docs/ides/); [ERC tokens](https://ethereum.org/developers/docs/standards/tokens/) |
| Git | Learn | Contracts are public. So is your history | [version control systems](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control); [Git](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository); [repo hosting services: GitHub, GitLab, Bitbucket](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git) |
| Ethereum | Learn | Start with one chain | [Ethereum](https://ethereum.org/what-is-ethereum/); [EVM-based blockchains](https://ethereum.org/developers/docs/evm/); [on-chain scaling](https://ethereum.org/developers/docs/scaling/) |
| Contract tools | Learn | Pick Foundry or Hardhat. Not both | [smart contract frameworks](https://ethereum.org/developers/docs/frameworks/); [Foundry](https://www.getfoundry.sh/introduction/getting-started); [Hardhat](https://hardhat.org/docs/tutorial); [deployment](https://ethereum.org/developers/docs/smart-contracts/deploying/) |
| Old contract tools | Skip | Gone or unmaintained. See the changes below | [Truffle](https://archive.trufflesuite.com/docs/truffle/quickstart/); [Brownie](https://eth-brownie.readthedocs.io/en/latest/); [web3.js](https://docs.web3js.org/) |

## Ring 1: a working app

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Testing | Learn | You can't patch it quietly later | [unit tests](https://www.getfoundry.sh/forge/testing); [integration tests](https://ethereum.org/developers/docs/smart-contracts/testing/); [code coverage](https://getfoundry.sh/guides/coverage); [testing practices](https://getfoundry.sh/guides/best-practices) |
| Security | Learn | Bugs here cost real money | [common threat vectors](https://scs.owasp.org/sctop10/); [source of randomness attacks](https://scs.owasp.org/SCWE/SCSVS-BLOCK/SCWE-024/); [fuzz testing and static analysis](https://ethereum.org/developers/docs/smart-contracts/testing/); [Slither](https://ethereum.org/developers/tutorials/how-to-use-slither-to-find-smart-contract-bugs/); [Echidna](https://ethereum.org/developers/tutorials/how-to-use-echidna-to-test-smart-contracts/); [OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/); [management platforms](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) |
| Old security tools | Skip | No longer worth starting with | [Manticore](https://secure-contracts.com/program-analysis/manticore/index.html); [MythX](https://mythx.io/sunset) |
| The app around the contract | Learn | Mostly ordinary web development | [dApps, decentralized applications](https://ethereum.org/developers/docs/dapps/); [JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting); [React](https://react.dev/learn); [client libraries](https://ethereum.org/developers/docs/apis/javascript/); [ethers.js](https://docs.ethers.org/v6/getting-started/); [architecture](https://ethereum.org/developers/docs/dapps/); [maintenance](https://ethereum.org/developers/docs/smart-contracts/upgrading/) |
| Other frontends and languages | Later | Only if you already use them | [supporting languages: Python, Go](https://ethereum.org/developers/docs/apis/backend/); [frontend frameworks: Vue, Angular](https://vuejs.org/guide/introduction.html) |
| Talking to a node | Later | Rent one before you run one | [node as a service](https://ethereum.org/developers/docs/nodes-and-clients/nodes-as-a-service/); [Alchemy](https://www.alchemy.com/docs/reference/node-api-overview); [Infura](https://docs.metamask.io/services/); [Quicknode](https://www.quicknode.com/docs/ethereum); [Moralis](https://docs.moralis.com/); [client nodes: Geth, Besu, Nethermind](https://ethereum.org/developers/docs/nodes-and-clients/) |
| Outside data | Later | A contract can't see the outside world | [oracles](https://ethereum.org/developers/docs/oracles/); [oracle networks](https://ethereum.org/developers/docs/oracles/); [Chainlink](https://docs.chain.link/getting-started/conceptual-overview); [hybrid smart contracts](https://chain.link/education-hub/hybrid-smart-contracts); [decentralized storage](https://docs.ipfs.tech/concepts/what-is-ipfs/) |

## Ring 0: scale and other chains

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Running it | Learn | Launch day is the start | [monitoring](https://docs.openzeppelin.com/monitor/quickstart); [upgrades](https://ethereum.org/developers/docs/smart-contracts/upgrading/); [building for scale](https://ethereum.org/developers/docs/scaling/) |
| Layer 2 | Later | Cheaper, and where many apps now live | [L2 blockchains](https://ethereum.org/layer-2/); [Arbitrum](https://docs.arbitrum.io/welcome/arbitrum-gentle-introduction); [optimistic rollups and fraud proofs](https://ethereum.org/developers/docs/scaling/optimistic-rollups/); [zk rollups and zero knowledge proof](https://ethereum.org/developers/docs/scaling/zk-rollups/); [validium](https://ethereum.org/developers/docs/scaling/validium/) |
| Older scaling ideas | Later | Read once, for the history | [state and payment channels](https://ethereum.org/developers/docs/scaling/state-channels/); [plasma](https://ethereum.org/developers/docs/scaling/plasma/); [sidechains](https://ethereum.org/developers/docs/scaling/sidechains/); [Ethereum 2.0](https://ethereum.org/roadmap/merge/) |
| Other EVM chains | Later | Your Solidity mostly works here too | [Polygon](https://docs.polygon.technology/pos/overview/); [Binance Smart Chain](https://docs.bnbchain.org/bnb-smart-chain/developers/quick-guide/); [Gnosis Chain](https://docs.gnosischain.com/developers/quickstart); [Avalanche](https://build.avax.network/docs/primary-network) |
| Chains with their own language | Later | A second ecosystem, after the first | [Solana](https://solana.com/developers/docs/quickstart); [Rust](https://doc.rust-lang.org/book/); [TON](https://docs.ton.org/start-here); [TVM-based chains](https://docs.ton.org/tvm/overview); [Gosh](https://docs.gosh.sh/); [Venom](https://docs.venom.foundation/); [Vyper](https://docs.vyperlang.org/en/stable/); [Substrate](https://docs.polkadot.com/parachains/get-started/); [blockchain interoperability](https://ethereum.org/developers/docs/bridges/) |
| Chains that closed or moved | Skip | Old tutorials still name them. Don’t start here | [Huobi Eco Chain](https://observers.com/heco-network-by-huobi-the-tail-of-fail); [Fantom](https://www.soniclabs.com/blog/sonics-successful-network-migration-what-this-means-for-fantom-opera); [Moonbeam / Moonriver](https://moonbeam.network/news/moonriver-strategic-update-movr-is-migrating-to-base); [Everscale](https://broxus.com/blog/20260923/broxus-to-end-everscale-infrastructure-support-on-september-29) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Reentrancy and access control | Learn | The two mistakes to know by name | [reentrancy](https://docs.soliditylang.org/en/latest/security-considerations.html); [access control](https://ethereum.org/developers/docs/smart-contracts/security/); [checks before effects](https://docs.soliditylang.org/en/latest/security-considerations.html) | [ethereum.org](https://ethereum.org/developers/docs/smart-contracts/security/) | 1 |
| Gas | Learn | Every line of your contract costs someone money | [gas limits](https://ethereum.org/developers/docs/gas/); [storage costs](https://docs.soliditylang.org/en/latest/introduction-to-smart-contracts.html); [reading a gas report](https://www.getfoundry.sh/forge/gas-reports) | [ethereum.org](https://ethereum.org/developers/docs/gas/) | 2 |
| Safe keys | Learn | Keys and people lose more than clever bugs do | [hardware wallets](https://www.ledger.com/academy/hardwarewallet/best-practices-when-using-a-hardware-wallet); [multisig](https://ethereum.org/developers/docs/smart-contracts/); [test keys only while learning](https://getfoundry.sh/guides/best-practices/key-management) | [castlelabs.io](https://castlelabs.io/research/crypto-hacks) | 2 |
| viem | Learn | The newer choice next to ethers.js | [viem](https://viem.sh/docs/getting-started); [wagmi](https://wagmi.sh/react/getting-started); [typed contracts](https://wagmi.sh/react/typescript) | [viem.sh](https://viem.sh/) | 1 |
| Smart accounts | Later | Wallets without a scary secret phrase | [account abstraction](https://ethereum.org/roadmap/account-abstraction/); [ERC-4337](https://docs.erc4337.io/); [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) | [eips.ethereum.org](https://eips.ethereum.org/EIPS/eip-7702) | 0 |
| Invariant tests | Later | State what must always be true, then attack it | [invariants](https://www.getfoundry.sh/forge/invariant-testing); [handlers](https://www.getfoundry.sh/forge/invariant-testing); [fork tests](https://www.getfoundry.sh/forge/fork-testing) | [getfoundry.sh](https://www.getfoundry.sh/forge/invariant-testing) | 0 |
| Reading the chain | Later | Contracts are bad at answering questions | [events](https://ethereum.org/developers/docs/smart-contracts/anatomy/); [block explorers](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/); [indexers](https://thegraph.com/docs/en/about/) | [ethereum.org](https://ethereum.org/developers/docs/data-and-analytics/) | 1 |
| Transaction order | Later | Others see your trade before it lands | [MEV](https://ethereum.org/developers/docs/mev/); [sandwich attacks](https://ethereum.org/developers/docs/mev/) | [ethereum.org](https://ethereum.org/developers/docs/mev/) | 0 |
| The law | Later | Rules differ by country. Check yours | [token rules](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica); [MiCA in the EU](https://eur-lex.europa.eu/EN/legal-content/summary/european-crypto-assets-regulation-mica.html) | [esma.europa.eu](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) | 0 |
| Signing messages | Learn | Users approve things by signing, so read it first | typed data signing; Sign-In with Ethereum; reading a signature request | [eips.ethereum.org](https://eips.ethereum.org/EIPS/eip-712) | 1 |
| Publishing source code | Learn | Let anyone check your code matches the chain | source verification; Sourcify; block explorer verification | [docs.sourcify.dev](https://docs.sourcify.dev/docs/intro) | 1 |
| Price tricks | Learn | Attackers bend prices your contract trusts | oracle price manipulation; flash loan attacks; stale price checks | [scs.owasp.org](https://scs.owasp.org/sctop10/) | 0 |
| Proxy pitfalls | Later | Upgradeable contracts can break in quiet ways | proxy contracts; storage layout collisions; initializer mistakes | [docs.openzeppelin.com](https://docs.openzeppelin.com/upgrades-plugins/proxies) | 0 |
| Attacks outside the code | Learn | Big losses often come from people and websites | phishing approvals; front-end and package attacks; multisig signing tricks | [scs.owasp.org](https://scs.owasp.org/sctop10/) | 0 |
| Network upgrades | Later | The chain changes, and old assumptions can break | hard fork schedule; gas repricing; testing on upgraded testnets | [ethereum.org](https://ethereum.org/roadmap/glamsterdam/) | 0 |
| AI code review | Later | AI finds some bugs, so never trust it alone | agent benchmarks; checking AI findings; human review | [openai.com](https://openai.com/index/introducing-evmbench) | 0 |
| Rollup data | Later | Cheap chains keep their data somewhere, know where | data availability; blobs; validium trade-off | [ethereum.org](https://ethereum.org/developers/docs/data-availability/) | 0 |

## Changed since the roadmap

- Truffle and Ganache were shut down. Use Foundry or Hardhat 3 ([Truffle](https://archive.trufflesuite.com/)).
- web3.js is archived. Use viem or ethers.js ([repository](https://github.com/web3/web3.js)).
- Brownie is no longer actively maintained ([docs](https://eth-brownie.readthedocs.io/en/latest/)).
- MythX closed ([notice](https://mythx.io/sunset)), and Manticore is archived ([repository](https://github.com/trailofbits/manticore)).
- Fantom moved to a new chain, Sonic ([Sonic Labs](https://www.soniclabs.com/blog/sonics-successful-network-migration-what-this-means-for-fantom-opera)).
- Moonbeam and Moonriver are moving to Base as tokens, and Moonriver's own chain is winding down ([Moonbeam](https://moonbeam.network/news)).
- Huobi Eco Chain was shut down ([Observers](https://observers.com/heco-network-by-huobi-the-tail-of-fail)). Broxus, which ran much of Everscale, ended its support on 29 September 2026 ([Broxus](https://broxus.com/blog/20260923/broxus-to-end-everscale-infrastructure-support-on-september-29)).
- OpenZeppelin set 1 July 2026 to close Defender, its hosted tool. Its open source Relayer and Monitor go on ([OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender)).
- Substrate is now part of the Polkadot SDK ([docs](https://docs.polkadot.com/)).

## Where the topics come from

Topic names were checked against the [roadmap.sh blockchain roadmap](https://roadmap.sh/blockchain), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
