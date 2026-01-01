/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Brand Colors
        "bv-red": {
          DEFAULT: "#DA251D",
          hover: "#EF4444",
          light: "#FEF2F2",
          glow: "rgba(218, 37, 29, 0.2)",
        },
        // Base Colors (Dark Mode)
        charcoal: {
          DEFAULT: "#1E1E2A",
          light: "#27272A",
          lighter: "#3F3F46",
        },
        // Functional Accents
        "blue-trust": "#3B82F6",
        "green-growth": "#10B981",
        "yellow-attention": "#EAB308",
        "purple-ai": "#8B5CF6",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "float-1": "float1 4s ease-in-out infinite",
        "float-2": "float2 5s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "testimonial-slide": "slide 9s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        float1: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(2deg)" },
        },
        float2: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(-2deg)" },
        },
        glow: {
          "0%": { opacity: "0.5", transform: "scale(1)" },
          "100%": { opacity: "1", transform: "scale(1.05)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slide: {
          "0%, 30%": { transform: "translateX(0)" },
          "33%, 63%": { transform: "translateX(calc(-100%/3 - 8px))" },
          "66%, 96%": { transform: "translateX(calc(-200%/3 - 16px))" },
          "100%": { transform: "translateX(0)" },
        },
      },
      boxShadow: {
        "btn-glow": "0 4px 14px rgba(218, 37, 29, 0.25)",
        "btn-glow-hover": "0 6px 20px rgba(218, 37, 29, 0.35)",
        "card-glow": "0 20px 40px rgba(0, 0, 0, 0.1)",
        "card-glow-dark": "0 20px 40px rgba(218, 37, 29, 0.1)",
      },
    },
  },
  plugins: [],
};
