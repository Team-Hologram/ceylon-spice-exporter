const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#1A4314",
          foreground: "#FFFFFF",
          50: "#E8F5E6",
          100: "#C8E6C4",
          200: "#A4D69E",
          300: "#7FC677",
          400: "#5FB659",
          500: "#1A4314",
          600: "#163A11",
          700: "#12300E",
          800: "#0E260B",
          900: "#0A1C08",
        },
        secondary: {
          DEFAULT: "#964B00",
          foreground: "#FFFFFF",
          50: "#FDF5E6",
          100: "#F9E6C2",
          200: "#F5D699",
          300: "#E8C170",
          400: "#DBAC4D",
          500: "#964B00",
          600: "#854300",
          700: "#743B00",
          800: "#633300",
          900: "#522B00",
        },
        accent: {
          DEFAULT: "#B8860B",
          foreground: "#FFFFFF",
        },
        cream: "#FBFBF6",
        charcoal: "#1F1F1F",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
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
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
      },
    },
  },
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
