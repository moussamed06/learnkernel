# Spring Boot

Build web services and APIs in Java with less setup.

Last checked: 2026-12-29

## What it is

Spring Boot is a tool built on the Spring Framework for making Java applications. You add a "starter" for what you need, such as web or database support, and Boot sets up sensible defaults. Your app can run as one packaged file (a jar) with the web server inside. You mark classes with labels called annotations to say what they do.

**Good for:** Good for APIs and business back ends that need databases, security and monitoring, especially in teams that already use Java.

**Not for:** For a tiny script or a first taste of web programming, something lighter such as Flask or Express has less to learn. If your team writes C#, pick ASP.NET Core.

**Before you start:** Know basic Java first: classes, methods, lists and records, plus what a web request is.

## The same small program

```java
package demo;
import java.util.List;
import java.util.stream.Stream;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.*;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
public class Shop {
    record Item(String name, int price) {}

    @GetMapping("/cheap")
    List<String> cheap() {
        return Stream.of(new Item("tea", 2), new Item("cake", 4),
                new Item("bread", 3))
            .filter(i -> i.price() <= 3).map(Item::name).toList();
    }
    public static void main(String[] args) {
        SpringApplication.run(Shop.class, args);
    }
}
```

```output
["tea","bread"]
```

The label @GetMapping ties the /cheap address to one method, and the returned list becomes JSON by itself.

Tested: yes, built with Maven and run on Java 21 with Spring Boot 4.2.1, then asked for /cheap

## Path

### Ring 3: First steps

Project: A page at /hello that greets you by name

| Stop | Verdict | Why |
| --- | --- | --- |
| [Create a project](https://spring.io/quickstart) | Learn | Every Spring Boot app starts here |
| [Your first application](https://docs.spring.io/spring-boot/tutorial/first-application/index.html) | Learn | See what each starting line does |
| [Your first REST endpoint](https://spring.io/guides/gs/rest-service) | Learn | Answer a web request with JSON |
| [Project layout](https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html) | Learn | Knowing where code goes saves confusion |

### Ring 2: The basics

Project: A to-do API that keeps items in memory

| Stop | Verdict | Why |
| --- | --- | --- |
| [Beans and dependency injection](https://docs.spring.io/spring-boot/reference/using/spring-beans-and-dependency-injection.html) | Learn | Spring creates and connects your objects |
| [Request mapping](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html) | Learn | Choose which method answers which address |
| [Starters and build tools](https://docs.spring.io/spring-boot/reference/using/build-systems.html) | Learn | Add features by adding one dependency |
| [Settings and configuration](https://docs.spring.io/spring-boot/reference/features/external-config.html) | Learn | Change behaviour without changing code |
| [Auto-configuration](https://docs.spring.io/spring-boot/reference/using/auto-configuration.html) | Later | Understand the magic when something surprises you |

### Ring 1: Build something real

Project: A book list API with a database, checks and tests

| Stop | Verdict | Why |
| --- | --- | --- |
| [Databases with Spring Data JPA](https://spring.io/guides/gs/accessing-data-jpa) | Learn | Save data that survives a restart |
| [Checking input](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html) | Learn | Never trust what a visitor sends |
| [Error responses](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html) | Learn | Tell the caller clearly what went wrong |
| [Testing](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html) | Learn | Catch broken code before users do |

### Ring 0: Ready for work

Project: Add login, health checks and a container to your API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Spring Security](https://spring.io/guides/gs/securing-web) | Learn | Control who can use your app |
| [Actuator health and metrics](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html) | Learn | See if a running app is healthy |
| [Containers with Docker](https://docs.spring.io/spring-boot/reference/packaging/container-images/dockerfiles.html) | Learn | Ship the same app to any server |
| [Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) | Later | Test against a real database |

## What AI gets wrong

- AI may add spring-boot-starter-web. In Spring Boot 4 that name is deprecated, so ask for spring-boot-starter-webmvc ([source](https://docs.spring.io/spring-boot/reference/using/build-systems.html)).
- AI may write security by extending WebSecurityConfigurerAdapter. That class was deprecated, so ask for a SecurityFilterChain bean instead ([source](https://spring.io/blog/2022/02/21/spring-security-without-the-websecurityconfigureradapter)).

Ask today: which objects does Spring create in this code, and how do they find each other? Explain it before changing anything.

## How much it is used

- In the Stack Overflow 2026 survey, 13% of those answering about web frameworks had used Spring Boot. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Spring Quickstart and REST guide, Spring](https://spring.io/guides/gs/rest-service). Short official start with working code
- [Spring Boot 4 Crash Course, Dan Vega](https://www.youtube.com/watch?v=ABEEqNEGc7w). Builds one real app with version 4
- [Building REST services with Spring, Spring](https://spring.io/guides/tutorials/rest). Grows one API step by step
- [Developing your first application, Spring docs](https://docs.spring.io/spring-boot/tutorial/first-application/index.html). Explains each line from nothing

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Spring Start Here, Second Edition, Laurentiu Spilca](https://www.manning.com/books/spring-start-here-second-edition) | Gentle book, still being written | eBook $47.99, seen on sale at $23.99 | [manning.com](https://www.manning.com/books/spring-start-here-second-edition) |

## Books

- [Learning Spring Boot 4, Turnquist and others](https://github.com/PacktPublishing/Learning-Spring-Boot-4). Newer book for starting with version 4. Paid

## YouTube

- [Spring Boot 4 Tutorial - Learn Spring Boot in 30 Minutes](https://www.youtube.com/watch?v=59twysAveKI), Amigoscode. Half hour tour of Spring Boot 4
- [Spring Boot 4 REST API Tutorial 🚀 | CRUD, Exception Handling & Swagger](https://www.youtube.com/watch?v=ZeKP8mxbE2I), Selenium Express. Builds a REST API with checks and errors
- [Spring Boot 4 Crash Course](https://www.youtube.com/watch?v=ABEEqNEGc7w), Dan Vega. A full course that builds one app
- [Bootiful Spring Boot 4 by Josh Long @ Spring I/O 2026](https://www.youtube.com/watch?v=6zfuCPQzrwE), Spring I/O. Conference talk showing what is possible

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic) | A small complete app to read | 9.8k | 2026-12-14 |
| [spring-guides/gs-rest-service](https://github.com/spring-guides/gs-rest-service) | The code behind the REST guide | 1.5k | 2026-12-01 |
| [spring-guides/tut-rest](https://github.com/spring-guides/tut-rest) | Step by step REST API example | 564 | 2026-09-01 |
| [spring-projects/spring-data-examples](https://github.com/spring-projects/spring-data-examples) | Many small database examples | 5.4k | 2026-08-03 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [spring-projects/spring-boot](https://github.com/spring-projects/spring-boot) | The framework itself | 82k | 2026-12-25 |
| [spring-projects/spring-framework](https://github.com/spring-projects/spring-framework) | The foundation Spring Boot builds on | 60k | 2026-12-28 |
| [spring-projects/spring-data-jpa](https://github.com/spring-projects/spring-data-jpa) | Database access with very little code | 3.3k | 2026-12-18 |
| [spring-projects/spring-security](https://github.com/spring-projects/spring-security) | Login and access rules | 9.7k | 2026-12-28 |
| [flyway/flyway](https://github.com/flyway/flyway) | Keeps database changes in order | 10k | 2026-12-16 |
| [testcontainers/testcontainers-java](https://github.com/testcontainers/testcontainers-java) | Real databases inside your tests | 8.8k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2013 | The Spring team announced Spring Boot as a first early release | [spring.io](https://spring.io/blog/2013/08/06/spring-boot-simplifying-spring-for-everyone) |
| 2014 | Spring Boot 1.0 was released | [spring.io](https://spring.io/blog/2014/04/01/spring-boot-1-0-ga-released) |
| 2018 | Spring Boot 2.0 was released | [spring.io](https://spring.io/blog/2018/03/01/spring-boot-2-0-goes-ga) |
| 2022 | Spring Boot 3.0 moved to Java 17 and the Jakarta packages | [spring.io](https://spring.io/blog/2022/11/24/spring-boot-3-0-goes-ga) |
| 2025 | Spring Boot 4.0 was released | [spring.io](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now) |
| 2026 | Spring Boot 4.2 was released | [spring.io](https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now) |

## Official sources

- [Spring Boot reference documentation](https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html). The official manual
- [Spring Boot system requirements](https://docs.spring.io/spring-boot/system-requirements.html). Which Java versions work
- [Spring guides](https://spring.io/guides). Short official how-tos
- [Spring Initializr](https://start.spring.io). Creates a new project for you
