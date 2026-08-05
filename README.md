# Expo Example Test Suite

A small [Expo](https://expo.dev) app used for QA exercises. It has a login screen in front of a two-tab demo app, a [Jest](https://jestjs.io) unit/component test suite, and a [Maestro](https://docs.maestro.dev) end-to-end suite.

## Requirements

- **Node.js 20 or newer** (24 recommended). This project includes an `.nvmrc`, so if you use [nvm](https://github.com/nvm-sh/nvm) just run:

   ```bash
   nvm use
   ```

   > Older Node versions (18 and below) fail on startup with `TypeError: configs.toReversed is not a function`.

- **iOS**: Xcode with an iOS Simulator installed (macOS only)
- **Android**: Android Studio with an emulator configured
- **Maestro CLI** (for end-to-end tests):

   ```bash
   curl -fsSL "https://get.maestro.mobile.dev" | bash
   ```

## Setup

```bash
npm install

# Build and install the app on a simulator (first time only, takes a few minutes)
npx expo run:ios       # or: npx expo run:android
```

`npx expo run:ios` also starts the Metro dev server. On later runs you can skip the build and just start Metro with `npx expo start`, then open the installed app on the simulator.

## The app

The app opens on a **Sign in** screen. Signing in with valid credentials leads to the Home/Explore tabs. **Log out** on the Home screen returns to the sign-in screen.

### Login behavior (spec)

- Valid credentials: username `admin`, password `password123` (shown as a hint on the screen).
- The **username is case-insensitive** (`admin`, `Admin`, and `ADMIN` are all valid) and leading/trailing whitespace in the username is ignored.
- The **password is case-sensitive** and must match exactly.
- Submitting an empty username or password shows a validation message without calling the API.
- Invalid credentials return an API error, and an error message is shown on the sign-in screen.
- While the sign-in request is in flight, the button is disabled and shows a spinner.

## Running the tests

### Unit / component tests (Jest)

```bash
npm test              # single run
npm run test:watch    # watch mode
```

Tests live in `__tests__` directories next to the code they cover (see `lib/__tests__/`).

> **Note:** `@testing-library/react-native` v14 made `render()` (and event helpers) **async** — write `await render(...)` before querying, even though many older tutorials show the sync pattern.

### End-to-end tests (Maestro)

The app must be installed on a running simulator/emulator with Metro running (see Setup), then:

```bash
npm run test:e2e                    # runs every flow in .maestro/
maestro test .maestro/01-smoke.yml  # or run a single flow
```

Flows live in [`.maestro/`](.maestro). Useful while writing flows:

```bash
maestro hierarchy    # dump the live view tree (find selectors / testIDs)
maestro record .maestro/02-login-success.yml   # render a video of a flow
```

## Your task

1. Get the app running and explore it.
2. Review the existing Jest and Maestro suites against the login spec above.
3. Improve the test coverage where you find it lacking, at whichever layer(s) you think are appropriate.
4. If you find any defects, document them: steps to reproduce, expected vs. actual behavior, and severity.

You may change application code if you believe it's necessary — just be ready to explain why.
