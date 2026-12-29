# Data structures and algorithms: everything to learn

The full list for the [Data structures and algorithms page](../fields/data-structures.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: before you start

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| One language | Learn | Use the one you know. Python if you know none | pick a language: Python, JavaScript, Java, C++, C#, Go, Rust, Ruby; language syntax; programming fundamentals |
| Basic code | Learn | If these are hard, stop and practise them first | control structures; functions; pseudo code; OOP basics |
| Why bother | Learn | The right container makes the code short and fast | what are data structures; why are data structures important |

## Ring 2: the ones you'll use every week

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Basic structures | Learn | Most real code needs only these | array; linked lists; stacks; queues; hash tables |
| How slow is it | Learn | Count the steps, not the seconds | algorithmic complexity; how to calculate complexity; time vs space complexity; Big-O notation; common runtimes: constant, logarithmic, linear, polynomial, exponential, factorial |
| Exact notation | Later | People say Big-O for all of these | asymptotic notation; Big-θ notation; Big-Ω notation |
| Searching | Learn | Binary search is worth writing yourself, twice | search algorithms; linear search; binary search |
| Simple sorts | Learn | Slow, but they teach the idea | sorting algorithms; bubble sort; insertion sort; selection sort |
| Recursion | Learn | A function that calls itself. Trees need it | recursion |

## Ring 1: trees, graphs and patterns

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Fast sorts | Learn | How sorting really works | merge sort; quick sort; divide and conquer |
| Trees | Learn | Folders, menus and web pages are trees | tree data structures; binary trees; binary search trees; tree traversal; in-order traversal; pre-order traversal; post-order traversal |
| Heaps | Learn | Always know the smallest item | heap; heap sort; two heaps; kth element |
| Graphs | Learn | Maps, networks and friends of friends | graph data structures; directed graph; undirected graph; breadth first search; depth first search; island traversal |
| Problem patterns | Learn | A handful of patterns solve most exercises | problem solving techniques; brute force; two pointer technique; sliding window technique; fast and slow pointers; merge intervals; cyclic sort |
| Practice sites | Learn | Little and often. Edabit first, LeetCode later | platforms to practice; Leetcode; Edabit |

## Ring 0: the hard ones

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Shortest paths | Learn | How a map app finds your way | shortest path algorithms; Dijkstra's algorithm; Bellman-Ford algorithm; A* algorithm |
| Choosing and remembering | Learn | Hard at first. It does click | greedy algorithms; backtracking; dynamic programming; randomised algorithms |
| Spanning trees | Later | Connect everything for the least cost | minimum spanning tree; Prim's algorithm; Kruskal's algorithm; disjoint set (union-find) |
| Trees inside databases | Later | Why an index makes a query fast | indexing; tree-based indexing; linear indexing; B-trees, B/B+ trees; ISAM; skip list |
| Special trees | Later | Learn the one your problem needs | advanced data structures; complex data structures; AVL trees; 2-3 trees; trie; segment trees; Fenwick trees; suffix trees and arrays |
| Many threads | Later | A different kind of hard | multi-threaded problems |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| The ones already in your language | Learn | You'll use these far more than you'll write them | deque; Counter; heapq; sets | [docs.python.org](https://docs.python.org/3/library/collections.html) | 2 |
| Sorting by a rule | Learn | What you actually do at work | sort keys; stable sorts; sorting by two things | [docs.python.org](https://docs.python.org/3/howto/sorting.html) | 2 |
| Hash collisions | Learn | Why a fast table can turn slow | hash functions; collisions; load factor; resizing | [en.wikipedia.org](https://en.wikipedia.org/wiki/Hash_table) | 2 |
| Average cost | Later | One slow step can be fine | amortized cost; growing lists | [en.wikipedia.org](https://en.wikipedia.org/wiki/Amortized_analysis) | 1 |
| Order with dependencies | Later | What must be built first | topological sort; cycle detection | [cp-algorithms.com](https://cp-algorithms.com/graph/topological-sort.html) | 1 |
| Working with bits | Later | Small tricks, some still useful | AND, OR, XOR; masks | [cp-algorithms.com](https://cp-algorithms.com/algebra/bit-manipulation.html) | 0 |
| Finding text | Later | How search inside a file works | prefix function; KMP; rolling hash | [cp-algorithms.com](https://cp-algorithms.com/string/prefix-function.html) | 0 |
| Problems nobody can solve fast | Later | Know when to settle for good enough | NP-complete problems; approximation | [en.wikipedia.org](https://en.wikipedia.org/wiki/NP-completeness) | 0 |
| Good enough structures | Later | A little wrong, very small | Bloom filters; approximate counts | [en.wikipedia.org](https://en.wikipedia.org/wiki/Bloom_filter) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh datastructures-and-algorithms roadmap](https://roadmap.sh/datastructures-and-algorithms), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
