# Decisions only you can make

Last checked: 2026-12-30. Reasons and sources are in [findings.md](findings.md).

## Needed before we build

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | **Do we build the pilot?** | **Yes.** Eight Python lessons, as in the [plan](plan.md). Nothing more yet |
| 2 | **Who checks each lesson before it goes live?** | You, or a person you name. About 4 hours for the pilot. If nobody can, don't start. AI should not approve its own lessons |
| 3 | **Who watches five beginners?** | You, or someone you trust. 5 to 8 hours. This is the only honest test without tracking |
| 4 | **Do we have an iPhone to test on?** | Test in the first week. We tested only Chromium on a computer |
| 5 | **Is a 1.2 MB Python download fine?** | Yes. It loads only after a tap on Run, once. In our slow phone test this took about 8 seconds |
| 6 | **Which licence do our own lessons get?** The repository is public and has no licence, so by default nobody may reuse it | CC BY 4.0 for lesson text, MIT for code in lessons. Others may then translate and share, with credit. Keep the logo and name out of it. If you don't want reuse, say so clearly |
| 7 | **Do we copy from non-commercial sources?** You have a donation link, and the rules don't say if that is allowed | No. Write our own text. Link to those sources |

## Can wait until after the pilot

| # | Decision | Recommendation |
| --- | --- | --- |
| 8 | **Outside links beside our lessons** | Keep them, as "Read more". Our lesson comes first |
| 9 | **Which path comes second?** | HTML and CSS |
| 10 | **Languages we can't run well:** Rust and C, and mostly Go and Java | Say it openly and link out. No server |
| 11 | **Arabic or other languages** | After the English lessons are stable. Needs a new font, which changes the brand, and a person who reads Arabic well |
| 12 | **Security rules (CSP) for the site** | Useful, but a separate job. Brython needs an exception |

## Would break a principle

You asked us to mark these. We recommend **no** to all of them.

| # | Idea | What you would give up |
| --- | --- | --- |
| 13 | A server to run Rust, C or Java | No backend. Monthly cost, and protection against abuse |
| 14 | Accounts to sync progress | No accounts. A progress file does the job |
| 15 | Anonymous visitor counting | No tracking |
| 16 | Embedded videos | No requests to other hosts |
| 17 | An AI tutor | No backend, or a request to another host |

## Please check yourself

| # | Question | Why |
| --- | --- | --- |
| 18 | **Which Vercel plan do you use?** | The free plan is only for "personal or non-commercial use" ([terms](https://vercel.com/legal/terms)). We can't tell how Vercel sees a donation link. Ask them |
| 19 | **Did roadmap.sh give permission?** | The existing [README](../README.md) says that its terms ban derivative works, and that you should ask first. We did not check the terms again |
| 20 | **Are the "Proposed" points in the [spec](../../specs/2026-12-29-learnkernel.md) confirmed?** | The spec still marks "no framework" and Vercel hosting as not confirmed. This plan depends on both |

## How to answer

A short reply is enough. For example: "1 yes, 2 me, 3 me, 4 yes, 5 yes, 6 yes, 7 no copying."
