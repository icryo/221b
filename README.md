# @221b/parlour

A minimal greyscale Tailwind CSS preset for mobile-first design.

## Installation

```bash
npm install @221b/parlour
```

Or install from GitHub:

```bash
npm install github:221b/parlour
```

## Usage

### 1. Add the preset to your Tailwind config

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import { preset } from "@221b/parlour";

const config: Config = {
  presets: [preset],
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
};

export default config;
```

### 2. Import the styles

```css
/* globals.css */
@import "@221b/parlour/styles";
```

Or in your entry file:

```ts
import "@221b/parlour/styles/globals.css";
```

## Configuration

Use `createPreset()` for custom options:

```ts
import { createPreset } from "@221b/parlour";

const config: Config = {
  presets: [
    createPreset({
      darkMode: "media",  // "class" (default) | "media" | false
      radius: 0.5,        // base border radius in rem (default: 0.75)
    }),
  ],
  content: [...],
};
```

## Dark Mode

Dark mode uses the `class` strategy by default. Toggle by adding/removing the `dark` class on `<html>`:

```ts
// Toggle dark mode
document.documentElement.classList.toggle("dark");
```

For system preference:

```ts
createPreset({ darkMode: "media" })
```

## Color Tokens

| Token | Usage |
|-------|-------|
| `background` | Page background |
| `background-subtle` | Grouped sections, subtle areas |
| `foreground` | Primary text |
| `card` | Card/surface background |
| `primary` | Primary buttons, active states |
| `secondary` | Secondary buttons, hover states |
| `muted` | Disabled states |
| `muted-foreground` | Secondary text |
| `border` | Borders |
| `input` | Input borders |
| `ring` | Focus rings |
| `destructive` | Error/danger states |

## NativeWind

For React Native with NativeWind, add the NativeWind preset:

```ts
import { preset } from "@221b/parlour";

const config: Config = {
  presets: [require("nativewind/preset"), preset],
  content: [...],
};
```

## License

MIT
