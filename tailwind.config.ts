import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#04060c",
        ink: "#e6f1ff",
        muted: "#6b7a96",
        line: "#1a2233",
        neural: "#4d8bff",
        signal: "#3ed8a3",
        cortex: "#a47df4",
        cyber: "#5fdde9",
        warn: "#ff7a6b",
        amber: "#ffb547",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
        cjk: ["var(--font-cjk)", "Noto Sans SC", "system-ui"],
      },
      letterSpacing: {
        monumental: "-0.04em",
        cinema: "0.18em",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4,0,0.6,1) infinite",
        "spin-slow": "spin 80s linear infinite",
        "spin-rev": "spin 110s linear infinite reverse",
        "data-stream": "datastream 3s linear infinite",
        "blink": "blink 1.6s ease-in-out infinite",
        "drift": "drift 14s ease-in-out infinite",
      },
      keyframes: {
        datastream: { "0%": { strokeDashoffset: "0" }, "100%": { strokeDashoffset: "-40" } },
        blink: { "0%,100%": { opacity: "0.3" }, "50%": { opacity: "1" } },
        drift: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
    },
  },
  plugins: [],
};
export default config;
