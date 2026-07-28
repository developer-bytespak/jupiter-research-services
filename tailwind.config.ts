import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /*
         * Jupiter Research Services — clinical navy + teal palette.
         * The original token NAMES are kept (forest, sage, champagne…) so the
         * hundreds of existing utility classes remap in place, but every VALUE
         * now points at the Jupiter Research Services clinical brand system.
         */
        forest: "#0c2e4e", // deep medical navy — headings / primary dark
        sage: "#127c82", // life-science teal — secondary accent
        ivory: "#eef3f8", // cool light surface — alternate surface
        mist: "#ffffff", // white — main page background
        sand: "#dce7f1", // soft cool blue
        champagne: "#2fa8a0", // aqua-teal — premium accent only
        terracotta: "#12557e", // steel blue — interactive accent / CTA
        charcoal: "#14212e",
        muted: "#566573", // graphite-slate body text
        line: "rgba(12, 46, 78, 0.12)",

        // Explicit brand tokens for new, purposeful usage
        plum: "#0c2e4e",
        royal: "#12557e",
        orchid: "#2e7cb8",
        lavender: "#dce7f1",
        lilac: "#eef4f9",
        cream: "#eef3f8",
        silver: "#9aa9b6",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderColor: {
        DEFAULT: "rgba(12, 46, 78, 0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(12, 46, 78, 0.28)",
        lift: "0 30px 70px -35px rgba(12, 46, 78, 0.35)",
        card: "0 10px 40px -24px rgba(12, 46, 78, 0.30)",
      },
      letterSpacing: {
        label: "0.18em",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
