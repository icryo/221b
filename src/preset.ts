import type { Config } from "tailwindcss";

export interface ParlourOptions {
  /**
   * Dark mode strategy
   * @default "class"
   */
  darkMode?: "class" | "media" | false;

  /**
   * Base border radius in rem
   * @default 0.75
   */
  radius?: number;
}

const defaultOptions: Required<ParlourOptions> = {
  darkMode: "class",
  radius: 0.75,
};

export function createPreset(options: ParlourOptions = {}): Partial<Config> {
  const opts = { ...defaultOptions, ...options };

  const config: Partial<Config> = {
    darkMode: opts.darkMode || undefined,
    theme: {
      extend: {
        fontFamily: {
          sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
          mono: ["JetBrains Mono", "Menlo", "Monaco", "Consolas", "monospace"],
        },
        borderRadius: {
          lg: `var(--radius)`,
          md: `calc(var(--radius) - 2px)`,
          sm: `calc(var(--radius) - 4px)`,
        },
        colors: {
          border: "hsl(var(--border))",
          input: "hsl(var(--input))",
          ring: "hsl(var(--ring))",
          background: {
            DEFAULT: "hsl(var(--background))",
            subtle: "hsl(var(--background-subtle))",
          },
          foreground: {
            DEFAULT: "hsl(var(--foreground))",
            muted: "hsl(var(--muted-foreground))",
          },
          primary: {
            DEFAULT: "hsl(var(--primary))",
            foreground: "hsl(var(--primary-foreground))",
          },
          secondary: {
            DEFAULT: "hsl(var(--secondary))",
            foreground: "hsl(var(--secondary-foreground))",
          },
          destructive: {
            DEFAULT: "hsl(var(--destructive))",
            foreground: "hsl(var(--destructive-foreground))",
          },
          muted: {
            DEFAULT: "hsl(var(--muted))",
            foreground: "hsl(var(--muted-foreground))",
          },
          accent: {
            DEFAULT: "hsl(var(--accent))",
            foreground: "hsl(var(--accent-foreground))",
          },
          popover: {
            DEFAULT: "hsl(var(--popover))",
            foreground: "hsl(var(--popover-foreground))",
          },
          card: {
            DEFAULT: "hsl(var(--card))",
            foreground: "hsl(var(--card-foreground))",
          },
        },
        boxShadow: {
          card: "0px 2px 8px rgba(0, 0, 0, 0.08)",
          float: "0px 8px 24px rgba(0, 0, 0, 0.12)",
        },
      },
    },
  };

  return config;
}

/**
 * Default Parlour preset with class-based dark mode
 */
export const preset = createPreset();
