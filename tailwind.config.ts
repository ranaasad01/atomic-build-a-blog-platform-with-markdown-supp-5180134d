import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      colors: {
        ink: {
          50: "#f8f9fa",
          100: "#f1f3f5",
          200: "#e9ecef",
          300: "#dee2e6",
          400: "#ced4da",
          500: "#adb5bd",
          600: "#868e96",
          700: "#495057",
          800: "#343a40",
          900: "#212529",
          950: "#0d0f10",
        },
        accent: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#343a40",
            maxWidth: "none",
            a: {
              color: "#2563eb",
              textDecoration: "underline",
              fontWeight: "500",
            },
            "h1, h2, h3, h4": {
              color: "#212529",
              fontWeight: "700",
              letterSpacing: "-0.025em",
            },
            code: {
              color: "#1d4ed8",
              backgroundColor: "#eff6ff",
              padding: "0.125rem 0.375rem",
              borderRadius: "0.25rem",
              fontSize: "0.875em",
              fontWeight: "500",
            },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            pre: {
              backgroundColor: "#0d1117",
              color: "#e6edf3",
              borderRadius: "0.75rem",
              padding: "1.5rem",
              overflowX: "auto",
            },
            "pre code": {
              backgroundColor: "transparent",
              color: "inherit",
              padding: "0",
              border: "none",
              fontSize: "0.875rem",
              fontWeight: "400",
            },
            blockquote: {
              borderLeftColor: "#60a5fa",
              borderLeftWidth: "4px",
              backgroundColor: "#eff6ff",
              padding: "1rem 1.5rem",
              borderRadius: "0 0.5rem 0.5rem 0",
              fontStyle: "normal",
              color: "#495057",
            },
            "blockquote p:first-of-type::before": { content: '""' },
            "blockquote p:last-of-type::after": { content: '""' },
            hr: { borderColor: "#e9ecef" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
