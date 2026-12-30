# ASP.NET Core

Build websites and web APIs in C# on Windows, Linux or macOS.

Last checked: 2026-12-29

## What it is

ASP.NET Core is Microsoft's free, open source web framework for .NET. A request comes in, passes through a chain of steps called middleware, and reaches your code, which sends back an answer. For small APIs you can write routes in a few lines (minimal APIs). It also offers controllers, Razor Pages and Blazor for larger apps and pages.

**Good for:** Good for web APIs and business apps, especially for people and teams who already like C#.

**Not for:** If your team writes Java, Spring Boot is the natural pick. For a simple static page you do not need a framework at all.

**Before you start:** Know basic C# first: variables, lists, functions, classes, and what a web request is.

## The same small program

```csharp
var app = WebApplication.CreateBuilder(args).Build();

var prices = new Dictionary<string, int>
{
    ["tea"] = 2, ["cake"] = 4, ["bread"] = 3
};

app.MapGet("/cheap", () => prices
    .Where(item => item.Value <= 3)
    .Select(item => item.Key));

app.Run();
```

```output
["tea","bread"]
```

MapGet connects the /cheap address to a few lines of code, and the result is sent back as JSON.

Tested: yes, built and run with the .NET 11.0.101 SDK, then asked for /cheap

## Path

### Ring 3: First steps

Project: An address at /hello that greets you by name

| Stop | Verdict | Why |
| --- | --- | --- |
| [C# basics](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/) | Learn | You need the language before the framework |
| [The dotnet command](https://learn.microsoft.com/en-us/dotnet/core/tools/) | Learn | Create, build and run your projects |
| [Your first minimal API](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api) | Learn | A working API in a few steps |

### Ring 2: The basics

Project: A to-do API that keeps items in memory

| Stop | Verdict | Why |
| --- | --- | --- |
| [Routing](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/routing) | Learn | Choose which code answers which address |
| [Parameter binding](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/parameter-binding) | Learn | Read values sent with a request |
| [Dependency injection](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection) | Learn | Used everywhere in ASP.NET Core |
| [Middleware](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/) | Learn | Steps every request passes through |
| [Configuration](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/) | Learn | Keep settings outside your code |

### Ring 1: Build something real

Project: A book list API with a database and input checks

| Stop | Verdict | Why |
| --- | --- | --- |
| [Databases with EF Core](https://learn.microsoft.com/en-us/ef/core/get-started/overview/first-app) | Learn | Save data that survives a restart |
| [Database migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/) | Learn | Change your tables safely over time |
| [Input validation](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/validation) | Learn | Never trust what a visitor sends |
| [Error handling in APIs](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling-api) | Learn | Tell the caller clearly what went wrong |
| [OpenAPI documents](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/openapi/aspnetcore-openapi) | Learn | Describe your API so others can use it |

### Ring 0: Ready for work

Project: Add login, tests and a container to your API

| Stop | Verdict | Why |
| --- | --- | --- |
| [Authentication](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/) | Learn | Know who is using your app |
| [Authorization](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/introduction) | Learn | Decide what each person may do |
| [Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests) | Learn | Check the whole app answers correctly |
| [Docker containers](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/docker/) | Learn | Ship the same app to any server |
| [Blazor](https://learn.microsoft.com/en-us/aspnet/core/blazor/) | Later | Build web pages in C# when needed |

## What AI gets wrong

- AI may start your app with WebHostBuilder or WebHost. These are marked obsolete since .NET 10, so ask for WebApplication.CreateBuilder ([source](https://learn.microsoft.com/en-us/dotnet/core/compatibility/aspnet-core/10/webhostbuilder-deprecated)).
- AI may expect a built-in Swagger test page. The built-in OpenAPI package does not include one, so ask how to add a viewer ([source](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/openapi/using-openapi-documents)).
- AI may put a password or key into a settings file. Never do that: ask for user secrets while you develop ([source](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets)).

Ask today: what happens to a request from arrival to answer in this program? Explain each step before changing any code.

## How much it is used

- In the Stack Overflow 2026 survey, 20% of those answering about web frameworks had used ASP.NET Core. ([source](https://survey.stackoverflow.co/2026/technology/data/web-framework))

## Free courses

- [Create a Minimal API, Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api). Build a real to-do API step by step
- [Minimal API learning path, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/aspnet-core-minimal-api). Short lessons with exercises
- [ASP.NET Core Full Course, Julio Casal](https://www.youtube.com/watch?v=YbRe4iIVYJk). One long video for beginners
- [Blazor tutorial, Microsoft](https://dotnet.microsoft.com/en-us/learn/aspnet/blazor-tutorial/intro). First web page written in C#

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [ASP.NET Core Essentials, Julio Casal](https://juliocasal.com/courses/aspnet-core-essentials) | Focused course on building APIs | $97 one time | [juliocasal.com](https://juliocasal.com/courses/aspnet-core-essentials) |

## Books

- [ASP.NET Core in Action, Third Edition, Andrew Lock](https://www.manning.com/books/asp-net-core-in-action-third-edition). Deep and clear, written for an older version. Paid
- [Architect Modern Web Applications, Microsoft](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/). Free design guide, written for .NET 8. Free

## YouTube

- [ASP.NET Core Full Course For Beginners (.NET 10)](https://www.youtube.com/watch?v=YbRe4iIVYJk), Julio Casal. Full beginner course on a recent version
- [Build a .NET 10 Web API from Scratch (Controllers, EF Core, SQL Server, DTOs)](https://www.youtube.com/watch?v=RwQVRXEs370), Patrick God. Builds an API with a database
- [Build Your First ASP.NET Core Web API | .NET 10 Full Tutorial](https://www.youtube.com/watch?v=W5tDM1TZNYU), Ripon Datta. A second take on your first API
- [Modern web development with ASP.NET Core & Blazor in .NET 11](https://www.youtube.com/watch?v=19L2hdUs3_s), dotnet. Official tour of what .NET 11 changed

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [dotnet/AspNetCore.Docs.Samples](https://github.com/dotnet/AspNetCore.Docs.Samples) | Small official examples | 225 | 2026-12-09 |
| [dotnet/eShop](https://github.com/dotnet/eShop) | A larger shop app to study | 11k | 2026-12-21 |
| [andrewlock/asp-dot-net-core-in-action-3e](https://github.com/andrewlock/asp-dot-net-core-in-action-3e) | Code from a well known book | 270 | 2025-01-31 |
| [ardalis/CleanArchitecture](https://github.com/ardalis/CleanArchitecture) | One way to organise a bigger app | 19k | 2026-12-23 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [dotnet/aspnetcore](https://github.com/dotnet/aspnetcore) | The framework itself | 39k | 2026-12-29 |
| [dotnet/efcore](https://github.com/dotnet/efcore) | The usual way to talk to databases | 15k | 2026-12-25 |
| [serilog/serilog](https://github.com/serilog/serilog) | Clear, searchable logs | 8.1k | 2026-12-16 |
| [FluentValidation/FluentValidation](https://github.com/FluentValidation/FluentValidation) | Readable rules for checking input | 9.8k | 2026-11-13 |
| [DapperLib/Dapper](https://github.com/DapperLib/Dapper) | Light database access with your own SQL | 18k | 2026-12-27 |
| [xunit/xunit](https://github.com/xunit/xunit) | Popular tool for writing tests | 4.6k | 2026-12-23 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2014 | Microsoft said it had open sourced ASP.NET and would open .NET Core | [weblogs.asp.net](https://weblogs.asp.net/scottgu/announcing-open-source-of-net-core-framework-net-core-distribution-for-linux-osx-and-free-visual-studio-community-edition) |
| 2016 | ASP.NET Core 1.0 was released | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/announcing-asp-net-core-1-0) |
| 2019 | ASP.NET Core 3.0 arrived with updates to Blazor | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/asp-net-core-and-blazor-updates-in-net-core-3-0) |
| 2021 | .NET 6 added minimal APIs | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/announcing-asp-net-core-in-net-6) |
| 2023 | ASP.NET Core in .NET 8 was released | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/announcing-asp-net-core-in-dotnet-8) |
| 2025 | .NET 10, a long term support release, came out | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/announcing-dotnet-10) |
| 2026 | .NET 11 came out with new ASP.NET Core features | [devblogs.microsoft.com](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11) |

## Official sources

- [ASP.NET Core fundamentals](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/). The official map of the ideas
- [Minimal APIs quick reference](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis). Short answers while you code
- [What's new in ASP.NET Core in .NET 11](https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11). Spot old advice in tutorials
- [Entity Framework Core documentation](https://learn.microsoft.com/en-us/ef/core/get-started/overview/first-app). Official database guide
