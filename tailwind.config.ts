import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10212B",
        sand: "#F5EFE6",
        dune: "#D9C7AA",
        copper: "#A5663F",
        pine: "#1F4B45",
        mist: "#DDE7E2"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16, 33, 43, 0.12)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(217, 199, 170, 0.45), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
