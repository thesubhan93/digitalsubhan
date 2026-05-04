import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 60px rgba(16, 185, 129, 0.12)"
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at top, rgba(16, 185, 129, 0.16), transparent 42%), radial-gradient(circle at bottom right, rgba(5, 150, 105, 0.12), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
