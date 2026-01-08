import type { Config } from "tailwindcss";

let plugin = require("tailwindcss/plugin");
let defaultTheme = require("tailwindcss/defaultTheme");

const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: ["class"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      screens: {
        "3xs": "375px",
        "2xs": "424px",
        xs: "480px",
        nav: "1280px",
        navDown: { max: "1279px" },
        "3xsDown": { max: "374px" },
        "2xsDown": { max: "423px" },
        xsDown: { max: "479px" },
        smDown: { max: "639px" },
        mdDown: { max: "767px" },
        lgDown: { max: "1023px" },
        xlDown: { max: "1279px" },
        "2xlDown": { max: "1535px" },
      },
      fontFamily: {
        base: ["Helvetica", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        base: "1rem",
      },
      lineHeight: {
        base: "1.22",
        prose: "1.44",
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
      transitionTimingFunction: {
        DEFAULT: "ease",
      },
      colors: {
        // Shadcn
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
      borderRadius: {
        // Shadcn
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        // Shadcn
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        // Shadcn
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      typography: ({ theme }: { theme: any }) => ({
        DEFAULT: {
          css: {
            color: "inherit",
            fontSize: theme("fontSize.base"),
            lineHeight: theme("lineHeight.prose"),
            "--tw-prose-body": "inherit",
            "--tw-prose-headings": "inherit",
            "--tw-prose-lead": "inherit",
            "--tw-prose-links": "inherit",
            "--tw-prose-bold": "inherit",
            "--tw-prose-counters": "inherit",
            "--tw-prose-bullets": "inherit",
            "--tw-prose-hr": "inherit",
            "--tw-prose-quotes": "inherit",
            "--tw-prose-quote-borders": "inherit",
            "--tw-prose-captions": "inherit",
            "--tw-prose-code": "inherit",
            "--tw-prose-pre-code": "inherit",
            "--tw-prose-pre-bg": "inherit",
            "--tw-prose-th-borders": "inherit",
            "--tw-prose-td-borders": "inherit",
            "--tw-prose-invert-body": "inherit",
            "--tw-prose-invert-headings": "inherit",
            "--tw-prose-invert-lead": "inherit",
            "--tw-prose-invert-links": "inherit",
            "--tw-prose-invert-bold": "inherit",
            "--tw-prose-invert-counters": "inherit",
            "--tw-prose-invert-bullets": "inherit",
            "--tw-prose-invert-hr": "inherit",
            "--tw-prose-invert-quotes": "inherit",
            "--tw-prose-invert-quote-borders": "inherit",
            "--tw-prose-invert-captions": "inherit",
            "--tw-prose-invert-code": "inherit",
            "--tw-prose-invert-pre-code": "inherit",
            "--tw-prose-invert-pre-bg": "rgb(0 0 0 / 50%)",
            "--tw-prose-invert-th-borders": "inherit",
            "--tw-prose-invert-td-borders": "inherit",
            p: {
              marginTop: "var(--prose-p-spacing, 1.25em)",
              marginBottom: "var(--prose-p-spacing, 1.25em)",
            },
          },
        },
      }),
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("tailwindcss-multi"),
    require("tailwind-scrollbar")({ nocompatible: true }),
    require("@tailwindcss/typography"),
    require("@tailwindcss/container-queries"),
    require("@tailwindcss/forms")({
      strategy: "class",
    }),
    plugin(function ({ addVariant }: { addVariant: any }) {
      addVariant("scrolled", [
        "body.page-scrolled &",
        "&:is(body.page-scrolled)",
      ]);

      addVariant("menu", ["body.menu-opened &", "&:is(body.menu-opened)"]);

      addVariant("media-hover", [
        "@media (hover: hover) and (pointer: fine) { &:hover }",
      ]);
    }),
  ],
} satisfies Config;

export default config;
