import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0px",
      sm: "0px",
      DEFAULT: "0px",
      md: "0px",
      lg: "0px",
      xl: "0px",
      "2xl": "0px",
      "3xl": "0px",
      full: "0px",
    },
    extend: {
      colors: {
        background: "#000000",
        surface: "#131313",
        "surface-dim": "#0e0e0e",
        "primary-gold": "#f3b61f",
        "on-primary": "#402d00",
        "text-main": "#e2e2e2",
        glass: "rgba(255, 255, 255, 0.03)",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      backdropBlur: {
        glass: "20px",
      },
      letterSpacing: {
        headline: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
