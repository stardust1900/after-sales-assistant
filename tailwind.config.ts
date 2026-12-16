import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', '"Source Han Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: "#FFFBF5",
          100: "#FFF4E8",
          200: "#FBE6D2",
          300: "#F5D5B8",
        },
      },
      boxShadow: {
        glass: "0 18px 60px -24px rgba(180, 83, 9, 0.18)",
        "glass-lg": "0 28px 80px -24px rgba(234, 88, 12, 0.30)",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(30px, -20px) scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'glow-drift': 'glow-drift 12s ease-in-out infinite',
      },
    },
  },
  plugins: [typography],
};

export default config;
