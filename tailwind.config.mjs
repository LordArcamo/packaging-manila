/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1C1A17",
          soft: "#44403A",
          muted: "#6B655B",
        },
        paper: {
          DEFAULT: "#FAF8F3",
          soft: "#F2ECE1",
          deep: "#EAE2D3",
        },
        line: "#E5DDCF",
        clay: {
          DEFAULT: "#B4633E",
          deep: "#974E2E",
          soft: "#D9A483",
        },
        olive: "#5B6149",
      },
      fontFamily: {
        display: ["'Fraunces Variable'", "Fraunces", "Georgia", "serif"],
        sans: ["'Inter Variable'", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        widest2: "0.22em",
      },
      maxWidth: {
        content: "76rem",
        prose2: "42rem",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,26,23,0.04), 0 8px 30px -12px rgba(28,26,23,0.18)",
        lift: "0 2px 6px rgba(28,26,23,0.06), 0 24px 60px -28px rgba(28,26,23,0.30)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "drawer-in": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
