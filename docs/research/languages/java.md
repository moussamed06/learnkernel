# Java

Big companies, Android history, strict habits. Wordy but steady.

Last checked: 2026-12-29

## What it is

Java is a strict language made for large programs that many people work on for many years. You compile it once and run it on any computer that has the Java runtime. It asks for more typing than Python and hides fewer surprises.

**Good for:** Banks, big company systems, older Android apps, and Minecraft.

**Not for:** Pick something else for quick scripts (Python), pages (JavaScript) or new Android apps (Kotlin).

## The same small program

```java
import java.util.Map;

void main() {
    var prices = Map.of("tea", 2, "cake", 4, "bread", 3);

    prices.forEach((name, price) -> {
        if (price <= 3) IO.println(name + " " + price);
    });
}
```

```output
tea 2
bread 3
```

This is the short form from Java 25. Older lessons wrap the same thing in a class. The order can change each time, because Map.of doesn’t promise one.

## Path

### Ring 3: Get it to run

Project: Guess the number

| Stop | Verdict | Why |
| --- | --- | --- |
| [Your first program](https://dev.java/learn/getting-started/) | Learn | Write, run, repeat |
| [Variables](https://dev.java/learn/language-basics/variables/) | Learn | Every one has a type |
| [Conditions and loops](https://dev.java/learn/language-basics/controlling-flow/) | Learn | Choosing and repeating |
| [Arrays](https://dev.java/learn/language-basics/arrays/) | Learn | A fixed row of things |

### Ring 2: Think in objects

Project: A tiny bank with two accounts

| Stop | Verdict | Why |
| --- | --- | --- |
| [Classes and objects](https://dev.java/learn/classes-objects/) | Learn | A plan, and the things made from it |
| [Interfaces](https://dev.java/learn/interfaces/) | Learn | A promise about what something can do |
| [Records](https://dev.java/learn/records/) | Learn | A simple box for data |
| [Exceptions](https://dev.java/learn/exceptions/) | Learn | When things go wrong |

### Ring 1: Use the good parts

Project: A program that sums up a CSV file

| Stop | Verdict | Why |
| --- | --- | --- |
| [Collections](https://dev.java/learn/api/collections-framework/) | Learn | Lists, sets and maps |
| [Lambdas](https://dev.java/learn/lambdas/) | Learn | Small functions you can pass around |
| [Streams](https://dev.java/learn/api/streams/) | Learn | Say what, not how |
| [Files](https://dev.java/learn/java-io/) | Learn | Read and write them |

### Ring 0: Work like a team

Project: A small web API with tests

| Stop | Verdict | Why |
| --- | --- | --- |
| [Maven](https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html) | Learn | Builds and packages |
| [JUnit](https://docs.junit.org/current/user-guide/) | Learn | Tests |
| [Spring Boot](https://spring.io/quickstart) | Learn | Where most Java web jobs are |
| [Virtual threads](https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html) | Later | Many things at once, cheaply |

## What AI gets wrong

- Comparing text with == asks if it’s the same object, not the same words. Use equals ([source](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/String.html)).
- Reading objects from data you don’t trust can run an attacker’s code ([source](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html)).

Ask today: Here is my class. Ask me what it is responsible for. If my answer has “and” in it, help me split it.

## How much it is used

- 27.6% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 3 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [Java Programming, Helsinki](https://java-programming.mooc.fi/). Still excellent exercises, but the university no longer updates it
- [Learn Java, Codecademy](https://www.codecademy.com/learn/learn-java) †. Lessons in the browser
- [Java track, Exercism](https://exercism.org/tracks/java). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Java Programming Masterclass (Udemy)](https://www.udemy.com/course/java-the-complete-java-developer-course/) † | 135 hours, updated November 2026 | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/best-java-courses) |
| [Java Programming and Software Engineering Fundamentals (Duke, Coursera)](https://www.coursera.org/specializations/java-programming) | University certificate | Coursera Plus, $399/year list | [techtalknews.com](https://techtalknews.com/posts/best-java-practice-resources) |

## Books

- [Think Java, Allen Downey and Chris Mayfield](https://greenteapress.com/wp/think-java-2e/). Short, for real beginners. Free to read
- [Effective Java, Joshua Bloch](https://www.oreilly.com/library/view/effective-java/9780134686097/). Read it after a year. Paid

## YouTube

- [Java Full Course for free ☕](https://www.youtube.com/watch?v=xTtL8E4LzTQ), Bro Code. Full course from Bro Code
- [Java Programming for Beginners – Full Course](https://www.youtube.com/watch?v=A74TOX803D0), freeCodeCamp.org. Full course from freeCodeCamp
- [Java Full Course for Beginners](https://www.youtube.com/watch?v=eIrMbAQSU34), Programming with Mosh. Shorter introduction from Mosh

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [iluwatar/java-design-patterns](https://github.com/iluwatar/java-design-patterns) | Patterns with working code | 95k | 2026-10-08 |
| [TheAlgorithms/Java](https://github.com/TheAlgorithms/Java) | Readable classic algorithms | 68k | 2026-12-25 |
| [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic) | The standard Spring sample app | 9.8k | 2026-12-14 |
| [akullpp/awesome-java](https://github.com/akullpp/awesome-java) | Library directory | 50k | 2026-09-23 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [spring-projects/spring-boot](https://github.com/spring-projects/spring-boot) | Web servers for companies | 82k | 2026-12-25 |
| [junit-team/junit-framework](https://github.com/junit-team/junit-framework) | Tests | 7.1k | 2026-12-29 |
| [apache/maven](https://github.com/apache/maven) | Builds your project | 5.4k | 2026-12-27 |
| [google/guava](https://github.com/google/guava) | Helpers Java forgot | 52k | 2026-12-29 |
| [libgdx/libgdx](https://github.com/libgdx/libgdx) | 2D and 3D games | 26k | 2026-12-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1991 | James Gosling’s team starts it at Sun, for interactive television | [wikipedia.org](https://en.wikipedia.org/wiki/Java_%28programming_language%29) |
| 1996 | Java 1.0 is released: “write once, run anywhere” | [wikipedia.org](https://en.wikipedia.org/wiki/Java_%28programming_language%29) |
| 2006 | Sun starts releasing Java as free software | [wikipedia.org](https://en.wikipedia.org/wiki/Java_%28programming_language%29) |
| 2010 | Oracle takes over Java when it buys Sun | [wikipedia.org](https://en.wikipedia.org/wiki/Sun_Microsystems) |
| 2014 | Java 8 brings lambdas | [wikipedia.org](https://en.wikipedia.org/wiki/Java_version_history) |
| 2025 | Java 25 lets beginners write a program without a class | [openjdk.org](https://openjdk.org/jeps/512) |

## Official sources

- [Learn Java, dev.java](https://dev.java/learn/). Oracle's official tutorials
- [Java documentation](https://docs.oracle.com/en/java/)

## roadmap.sh

[java](https://roadmap.sh/java), [spring-boot](https://roadmap.sh/spring-boot)

† The site blocks automated checks, so open this link by hand before publishing.
