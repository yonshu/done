import type { Config } from "tailwindcss"

export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "ibm-plex-sans": ["IBM Plex Sans", "sans-serif"],
        "bebas-neue": ["var(--bebas-neue)"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))", // artık --primary değişkenini kullanır
          foreground: "hsl(var(--primary-foreground))", // eksik olan buydu
          admin: "#e89940", // özel kullanım için
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "#e89940",
          "2": "#d98236",
          "3": "#c86f2d",
          "4": "#b75c23",
          "5": "#a5481a",
        },
        green: {
          DEFAULT: "#027A48",
          100: "#ECFDF3",
          400: "#4C7B62",
          500: "#2CC171",
          800: "#027A48",
        },
        red: {
          DEFAULT: "#EF3A4B",
          400: "#F46F70",
          500: "#E27233",
          800: "#EF3A4B",
        },
        orange: {
          100: "#e89940",
        },
        light: {
          100: "#FCEAD8",
          200: "#F6D3B3",
          300: "#FFF8F1",
          400: "#F4E6D4",
          500: "#E0B78A",
          600: "#FAF3ED",
          700: "#F9E5C5",
          800: "#FFF5E6",
        },
        dark: {
          100: "#3A2E1E",
          200: "#5B4224",
          300: "#4A3521",
          400: "#3E2C1A",
          500: "#2D1E0F",
          600: "#5F3B1A",
          700: "#7A4E24",
          800: "#422B17",
        },
        gray: {
          100: "#E2DAD2",
        },
      },
      screens: {
        xs: "480px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        pattern: "url('/images/pattern.webp')",
      },
    },
  },
} satisfies Config
