/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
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
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        canvas: "hsl(var(--canvas))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          elevated: "hsl(var(--surface-elevated))",
          subtle: "hsl(var(--surface-subtle))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: "#EEF4FF",
          100: "#DBE8FE",
          200: "#BFD7FE",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        info: {
          DEFAULT: "hsl(var(--info))",
          foreground: "hsl(var(--info-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: {
          50: '#F0F6FF',
          100: '#E0EDFF',
          200: '#BAD6FE',
          400: '#38BDF8',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#174A75',
          800: '#102B50',
          900: '#0B1F3F',
          950: '#07152E',
        },
        navy: {
          deep: '#07152E',
          rich: '#102B50',
          mid: '#174A75',
          cyan: '#167D9A',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        'xs': 'var(--shadow-xs)',
        'soft': 'var(--shadow-soft)',
        'elevated': 'var(--shadow-elevated)',
        'glass': 'var(--shadow-glass)',
        'glow': '0 0 32px -6px rgba(37, 99, 235, 0.30)',
        'glow-cyan': '0 0 32px -6px rgba(22, 125, 154, 0.35)',
        'glow-primary': '0 10px 30px -6px rgba(37, 99, 235, 0.36)',
      },
      zIndex: {
        base: '0',
        dropdown: '40',
        sticky: '100',
        sidebar: '120',
        overlay: '180',
        modal: '220',
        palette: '260',
        toast: '300',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "100%": {
            transform: "translateX(100%)",
          },
        },
        "footer-gradient-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        "aurora-drift-1": {
          "0%, 100%": { transform: "translate3d(0%, 0%, 0) scale(1)" },
          "50%": { transform: "translate3d(10%, 6%, 0) scale(1.08)" },
        },
        "aurora-drift-2": {
          "0%, 100%": { transform: "translate3d(0%, 0%, 0) scale(1.04)" },
          "50%": { transform: "translate3d(-12%, -8%, 0) scale(0.95)" },
        },
        "aurora-drift-3": {
          "0%, 100%": { transform: "translate3d(0%, 0%, 0) scale(1)" },
          "50%": { transform: "translate3d(-6%, 10%, 0) scale(1.1)" },
        },
        "gradient-pan": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 1.8s infinite",
        "footer-flow": "footer-gradient-flow 20s linear infinite",
        "aurora-1": "aurora-drift-1 18s ease-in-out infinite",
        "aurora-2": "aurora-drift-2 22s ease-in-out infinite",
        "aurora-3": "aurora-drift-3 26s ease-in-out infinite",
        "gradient-pan": "gradient-pan 16s ease infinite",
      },
    },
  },
  plugins: [],
};
