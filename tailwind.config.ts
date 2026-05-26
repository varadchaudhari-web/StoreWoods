import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Sora", "sans-serif"],
      },
      colors: {
        brand: {
          primary: "#166534",
          "primary-light": "#16a34a",
          "primary-dark": "#14532d",
          secondary: "#1E293B",
          "secondary-light": "#334155",
          accent: "#F59E0B",
          "accent-light": "#FCD34D",
          "accent-dark": "#D97706",
        },
        forest: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        slate: {
          750: "#253347",
          850: "#1a2537",
          950: "#0f1a2e",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-pattern":
          "linear-gradient(135deg, #052e16 0%, #166534 40%, #1E293B 100%)",
        "dashboard-gradient": "linear-gradient(135deg, #0f172a 0%, #1E293B 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
        "amber-gradient": "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
        "green-gradient": "linear-gradient(135deg, #166534 0%, #16a34a 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.12)",
        "glass-lg": "0 16px 48px 0 rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.16)",
        "card-hover": "0 20px 60px rgba(22,101,52,0.18)",
        "card-green": "0 8px 24px rgba(22,101,52,0.24)",
        premium: "0 24px 64px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "slide-in-right": "slideInRight 0.4s ease-out",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
