# React Native

Build Android and iPhone apps using JavaScript and React.

Last checked: 2026-12-29

## What it is

React Native lets you build phone apps with JavaScript or TypeScript. You describe each screen with React components, and they appear as real Android and iOS controls. Most people start with Expo, a set of tools that handles much of the setup.

**Good for:** One shared code base for Android and iPhone apps, especially if you already know React. Lists, forms, logins and most everyday apps fit well.

**Not for:** For a website, use React with a web framework. For heavy 3D games use a game engine, and for deep phone features consider Kotlin or Swift.

**Before you start:** Know basic JavaScript and a little React: components, props and state.

## The same small program

```js
import {FlatList, Text} from 'react-native';

const items = [
  {name: 'tea', price: 2},
  {name: 'cake', price: 4},
  {name: 'bread', price: 3},
];

export default function App() {
  const cheap = items.filter(item => item.price <= 3);

  return (
    <FlatList
      style={{marginTop: 60, paddingHorizontal: 20}}
      data={cheap}
      keyExtractor={item => item.name}
      renderItem={({item}) => <Text>{item.name}</Text>}
    />
  );
}
```

```output
tea
bread
```

There is no HTML here: FlatList and Text become real parts of the phone screen.

Tested: yes, rendered in a Jest test with React Native 0.89.1 and Testing Library, which showed tea and bread; not run on a phone or simulator

## Path

### Ring 3: Show your first screen

Project: A profile card with your name and hobbies

| Stop | Verdict | Why |
| --- | --- | --- |
| [Set up with Expo](https://docs.expo.dev/get-started/create-a-project/) | Learn | Create an app and open it on your phone |
| [React basics](https://reactnative.dev/docs/intro-react) | Learn | Components, props and state come first |
| [Core components](https://reactnative.dev/docs/intro-react-native-components) | Learn | The building blocks of every screen |
| [Layout with Flexbox](https://reactnative.dev/docs/flexbox) | Learn | Put things where you want them |

### Ring 2: Lists, typing and screens

Project: A shopping list with a second screen for details

| Stop | Verdict | Why |
| --- | --- | --- |
| [Lists with FlatList](https://reactnative.dev/docs/using-a-listview) | Learn | Show long lists without slowing down |
| [Text input](https://reactnative.dev/docs/handling-text-input) | Learn | Let people type into your app |
| [Touches with Pressable](https://reactnative.dev/docs/pressable) | Learn | React when someone taps something |
| [Navigation with Expo Router](https://docs.expo.dev/router/introduction/) | Learn | Move between screens, one file each |

### Ring 1: Build something real

Project: A notes app that keeps notes after closing

| Stop | Verdict | Why |
| --- | --- | --- |
| [Network requests](https://reactnative.dev/docs/network) | Learn | Get data from a server |
| [Saving data with SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Learn | Keep data on the phone after closing |
| [Safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/) | Learn | Keep content away from notches and bars |
| [DevTools and debugging](https://reactnative.dev/docs/react-native-devtools) | Learn | Find out why something is broken |
| [Unit testing](https://docs.expo.dev/develop/unit-testing/) | Learn | Check your app still works after changes |

### Ring 0: Get ready for work

Project: Send a test build to a friend's phone

| Stop | Verdict | Why |
| --- | --- | --- |
| [Security](https://reactnative.dev/docs/security) | Learn | Protect tokens and private data |
| [Performance](https://reactnative.dev/docs/performance) | Learn | Keep scrolling and animations smooth |
| [Building your app](https://docs.expo.dev/deploy/build-project/) | Learn | Make the files that get installed |
| [Submitting to app stores](https://docs.expo.dev/deploy/submit-to-app-stores/) | Learn | Get your app onto Google Play and Apple |
| [Updates over the air](https://docs.expo.dev/eas-update/introduction/) | Later | Send small fixes without a new store release |

## What AI gets wrong

- AI may use the built-in SafeAreaView, which is now deprecated. Ask for react-native-safe-area-context instead ([source](https://reactnative.dev/docs/safeareaview)).
- AI may put a secret API key in the app code, where anyone can read it. Ask how to keep the key on a server ([source](https://reactnative.dev/docs/security)).
- AI may show a long list inside ScrollView, which draws everything at once. Ask for FlatList ([source](https://reactnative.dev/docs/scrollview)).

Ask today: Explain what each component on this screen becomes on a phone, then quiz me before changing the code.

## How much it is used

- npm counted 24,852,814 downloads of the react-native package from 22 to 28 December 2026. ([source](https://api.npmjs.org/downloads/point/2026-12-22:2026-12-28/react-native))

## Free courses

- [Expo tutorial](https://docs.expo.dev/tutorial/introduction/). Official, builds one app for Android, iOS and web
- [React Native documentation](https://reactnative.dev/docs/getting-started). Official basics with examples you can edit
- [Full Stack Open part 10, University of Helsinki](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-react-native). Free university course on React Native

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Learn React Native, Zero To Mastery](https://zerotomastery.io/courses/learn-react-native/) | Long project course, page says updated December 2026 | $199 once, or a membership from $25 a month paid yearly | [zerotomastery.io](https://zerotomastery.io/courses/learn-react-native/) |

## Books

- [React and React Native, 6th Edition, Packt](https://www.packtpub.com/en-us/product/react-and-react-native-sixth-edition-9781837020294) †. Teaches React first, then React Native. Paid

## YouTube

- [React Native Full Course 2026 | Build a Mobile App Using Expo](https://www.youtube.com/watch?v=RdJhqaOIWn0), PedroTech. Full beginner course that uses Expo
- [React Native Crash Course 2026 - Build a Complete Mobile App](https://www.youtube.com/watch?v=XCifkDC0yXA), Traversy Media. Shorter crash course building one app
- [React Native Full Stack Course – Clerk, Postgres, NativeWind](https://www.youtube.com/watch?v=4GtVeULrNks), freeCodeCamp.org. Longer project with logins and a database
- [React Native Crash Course: Build a Pokédex App With AI](https://www.youtube.com/watch?v=nARu6acI5kM), Simon Grimm. Builds a small app with AI help

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [expo/examples](https://github.com/expo/examples) | Small example projects for one feature each | 3.8k | 2026-12-23 |
| [bluesky-social/social-app](https://github.com/bluesky-social/social-app) | A real social app you can read | 18k | 2026-12-26 |
| [infinitered/ignite](https://github.com/infinitered/ignite) | A starter project showing how teams organise apps | 20k | 2026-11-11 |
| [jondot/awesome-react-native](https://github.com/jondot/awesome-react-native) | A long list of libraries and guides | 36k | 2026-08-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [react/react-native](https://github.com/react/react-native) | React Native itself | 127k | 2026-12-29 |
| [expo/expo](https://github.com/expo/expo) | Tools and ready parts for camera, files and more | 54k | 2026-12-28 |
| [react-navigation/react-navigation](https://github.com/react-navigation/react-navigation) | Move between screens in your app | 25k | 2026-12-25 |
| [software-mansion/react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) | Smooth animations | 11k | 2026-12-28 |
| [TanStack/query](https://github.com/TanStack/query) | Fetch, cache and refresh server data | 51k | 2026-12-28 |
| [callstack/react-native-testing-library](https://github.com/callstack/react-native-testing-library) | Test screens the way people use them | 3.4k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2015 | Facebook releases React Native for iOS | [engineering.fb.com](https://engineering.fb.com/2015/03/26/android/react-native-bringing-modern-web-techniques-to-mobile/) |
| 2015 | React Native for Android follows | [engineering.fb.com](https://engineering.fb.com/2015/09/14/developer-tools/react-native-for-android-how-we-built-the-first-cross-platform-react-native-app/) |
| 2018 | The team announces a large rebuild of the insides | [reactnative.dev](https://reactnative.dev/blog/2018/06/14/state-of-react-native-2018) |
| 2024 | Version 0.76 turns the New Architecture on by default | [reactnative.dev](https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here) |
| 2025 | Version 0.82 is the first to run only on the New Architecture | [reactnative.dev](https://reactnative.dev/blog/2025/10/08/react-native-0.82) |
| 2026 | Version 0.84 makes the newer Hermes engine the default | [reactnative.dev](https://reactnative.dev/blog/2026/02/11/react-native-0.84) |
| 2026 | Version 0.89 is released | [reactnative.dev](https://reactnative.dev/blog/2026/12/09/react-native-0.89) |

## Official sources

- [React Native documentation](https://reactnative.dev/docs/getting-started). The official guide
- [Expo documentation](https://docs.expo.dev/get-started/create-a-project/). The recommended set of tools
- [React Native blog](https://reactnative.dev/blog). What changed in each version
- [Security guide](https://reactnative.dev/docs/security). How to handle secrets and data

† The site blocks automated checks, so open this link by hand before publishing.
