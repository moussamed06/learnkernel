# Git and GitHub

Save points for your code, and a place to work on it together.

## What it is

Git is a program on your computer that remembers every version of your project. GitHub is a website where you keep a copy, show it, and work on it with others. Git works without GitHub. GitHub is built on Git.

**Good for:** Every project longer than an afternoon, even when you’re alone. It’s also the easiest way to show your work.

**Not for:** Git isn’t a backup of everything. Large videos don’t belong in it, and passwords never do.

## How it works

- **Change your files.** Git sees what’s different, but saves nothing by itself.
- **Choose what belongs together.** git add puts changes on the pile for the next save point.
- **Save it with a sentence.** git commit makes the save point. Say why, not only what.
- **Try things on a branch.** A branch is a side road. The main road stays safe until you merge.
- **Share it.** git push sends it to GitHub. A pull request asks others to look before it’s merged.

## Path

### Ring 3: Save your work

Project: A project with ten save points, and one you went back to

| Stop | Verdict | Why |
|---|---|---|
| [What Git is](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) | Learn | The idea, before the commands |
| [Your first save points](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository) | Learn | status, add, commit |
| [Undo](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things) | Learn | What you’ll look up most |
| [What to leave out](https://git-scm.com/docs/gitignore) | Learn | The .gitignore file |

### Ring 2: Put it online

Project: Your first repository on GitHub, with a good README

| Stop | Verdict | Why |
|---|---|---|
| [Hello World](https://docs.github.com/en/get-started/start-your-journey/hello-world) | Learn | Repository, branch, pull request |
| [Connect safely](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) | Learn | With an SSH key |
| [A free website](https://docs.github.com/en/pages/quickstart) | Learn | GitHub Pages |
| [Good messages](https://cbea.ms/git-commit/) | Learn | Write for the person who reads it next year |

### Ring 1: Work with branches

Project: A pull request that someone else reviewed

| Stop | Verdict | Why |
|---|---|---|
| [Learn Git Branching](https://learngitbranching.js.org/) | Learn | A game you play in the browser |
| [Branch and merge](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) | Learn | The everyday way |
| [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) | Learn | How most teams work |
| [Merge conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line) | Learn | Two people, one line. Stay calm |
| [Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) | Learn | Write down what’s left to do |

### Ring 0: Work like a team

Project: Tests that run on every push, and one change to someone else’s project

| Stop | Verdict | Why |
|---|---|---|
| [GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart) | Learn | Let GitHub run your tests |
| [Protect the main branch](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) | Learn | Nobody breaks it by accident |
| [Your first open source change](https://opensource.guide/how-to-contribute/) | Learn | How to be welcome |
| [Rebase](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) | Learn | Tidy up before you share, never after |
| [Inside Git](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) | Later | It’s simpler than you’d think |

## What AI gets wrong

- Deleting a password in a new commit doesn’t remove it. It stays in the history. Change the password first, then clean up ([source](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)).
- AI is quick to suggest git push --force. It can erase other people’s work. Ask for a way that doesn’t, or use --force-with-lease ([source](https://git-scm.com/docs/git-push)).
- Lost a commit? Don’t panic and don’t start over. git reflog usually still knows where it was ([source](https://git-scm.com/docs/git-reflog)).

Ask today: This is what git status says. Tell me what it means in plain words, and which command would lose work, before you suggest any.

## Good to know

- GitHub said in May 2025 that 150 million people use it. ([source](https://en.wikipedia.org/wiki/GitHub))

## Free courses

- [Learn Git Branching](https://learngitbranching.js.org/). A game. You see every command move the tree
- [GitHub Skills](https://skills.github.com/). Short lessons inside real repositories
- [Version Control, MIT](https://missing.csail.mit.edu/2026/version-control/). One lecture that explains why it works
- [Git Basics, The Odin Project](https://www.theodinproject.com/lessons/foundations-git-basics). Calm, and part of a bigger course
- [Git and GitHub, freeCodeCamp](https://www.youtube.com/watch?v=RGOj5yH7evk). An hour, everything you need to start

## Paid courses

- [Learn Git, Boot.dev](https://www.boot.dev/courses/learn-git). You type every command yourself. Part of a membership
- [Git and GitHub, Coursera with Google](https://www.coursera.org/learn/introduction-git-github). In a clear order, with a certificate

## Books

- [Pro Git, Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2). The book. Chapters 1 to 3 are enough for a year. Free
- [Git from the Bottom Up, John Wiegley](https://jwiegley.github.io/git-from-the-bottom-up/). How it works inside, in an evening. Free

## YouTube

- [Git Explained in 100 Seconds](https://www.youtube.com/watch?v=hwP7WQkmECE), Fireship. Two minutes, to see what it’s about
- [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk), freeCodeCamp.org. The hour that gets you started
- [How to create a pull request in 4 min | GitHub for Beginners](https://www.youtube.com/watch?v=nCKdihvneS0), GitHub. A pull request, from GitHub itself
- [Never fear merge conflicts again - git merge/pull tutorial](https://www.youtube.com/watch?v=DloR0BOGNU0), Philomatics. Merge conflicts without fear
- [Git MERGE vs REBASE: Everything You Need to Know](https://www.youtube.com/watch?v=0chZFIZLR_0), ByteByteGo. Merge or rebase, drawn
- [How to use GitHub Actions | GitHub for Beginners](https://www.youtube.com/watch?v=BQrohJ3PT7I), GitHub. GitHub Actions, from GitHub itself

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [firstcontributions/first-contributions](https://github.com/firstcontributions/first-contributions) | Practise your first pull request here | 57k |
| [pcottle/learnGitBranching](https://github.com/pcottle/learnGitBranching) | The game from the path | 34k |
| [github/gitignore](https://github.com/github/gitignore) | Ready-made lists for every kind of project | 177k |
| [jesseduffield/lazygit](https://github.com/jesseduffield/lazygit) | Git with keys and colours, in the terminal | 85k |
| [cli/cli](https://github.com/cli/cli) | GitHub from the terminal | 48k |
| [git/git](https://github.com/git/git) | Git itself, kept in Git | 65k |

## History

| Year | What happened | Source |
|---|---|---|
| 1972 | SCCS, one of the first systems to remember versions | [Wikipedia](https://en.wikipedia.org/wiki/Source_Code_Control_System) |
| 1990 | CVS lets a team work on the same files | [Wikipedia](https://en.wikipedia.org/wiki/Concurrent_Versions_System) |
| 2005 | Linus Torvalds writes Git for the Linux project | [Wikipedia](https://en.wikipedia.org/wiki/Git) |
| 2008 | GitHub opens | [Wikipedia](https://en.wikipedia.org/wiki/GitHub) |
| 2018 | Microsoft buys GitHub | [Wikipedia](https://en.wikipedia.org/wiki/GitHub) |
| 2021 | GitHub Copilot, an AI that writes code with you | [Wikipedia](https://en.wikipedia.org/wiki/GitHub_Copilot) |

## Sources

- [Git reference](https://git-scm.com/docs). Every command
- [Pro Git](https://git-scm.com/book/en/v2). Also in many other languages
- [Oh Shit, Git!?!](https://ohshitgit.com/). What to type when it went wrong
- [Choose a license](https://choosealicense.com/). Before you share your code
