# Reelora

> 🚧 **Work in progress.** This is an experimental tvOS app built to explore custom video controls with `react-native-tvos`. Core playback works. Expect rough edges and ongoing changes. Contributions and feedback welcome.

## Demo

![Reelora demo](docs/demo.gif)

## Stack

- **react-native-tvos** — TV platform build
- **react-native-video** — video playback engine
- **react-native-reanimated** — overlay animations
- **@react-navigation/native** — screen navigation
- **@emotion/native** — styled components

## Getting Started

```sh
yarn install
```

### Start Metro

```sh
yarn start
```

### Run on tvOS

```sh
yarn ios
```

### Run on Android TV

```sh
yarn android
```

## Project Layout

```
src/
├── @types/             — TypeScript module declarations
├── components/
│   ├── BottomBar/      — Playback controls + seek bar
│   ├── ControlsOverlay/— Faded overlay container for bars
│   └── TopBar/         — Back button + video title
├── db/                 — Mock video data
├── hooks/
│   └── useVideoPlayer  — Video state, playback, auto-hide timer
├── pages/
│   ├── FullScreenVideo/— Video player with custom controls
│   └── Home/           — Video list / launcher
├── routes/             — Navigation config
└── themes/             — Nav bar theming
```

## 📺 Custom Video Controls

tvOS native video controls have focus engine bugs. `FullScreenVideo` replaces them with a custom overlay:

- **Top bar** — back button (TV focus target), video title
- **Bottom bar** — previous, -10s skip, play/pause, +10s skip, next
- **Seek bar** — tap to seek, shows elapsed + remaining time
- Controls fade after 4s idle. Tap the video to bring them back.

## Scripts

| Command | What it does |
|---------|-------------|
| `yarn start` | Metro dev server |
| `yarn ios` | Build + run on tvOS simulator |
| `yarn android` | Build + run on Android TV |
| `yarn lint` | Biome static analysis |
| `yarn test` | Jest test runner |

## Mock Streams

The app ships with public HLS test streams from Mux. See `src/db/video.ts` to swap in your own URLs.
