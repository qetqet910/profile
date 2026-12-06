import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class"],
  future: { hoverOnlyWhenSupported: true },
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Pretendard Variable"', "Pretendard", "system-ui", "sans-serif"]
      },
      // 색 값은 globals.css의 :root 한 곳에만 둔다.
      colors: {
        paper: token("--paper"),
        ink: token("--ink"),
        sage: token("--sage"),
        // 시트마다 바뀌는 색
        accent: token("--accent"),
        fg: "var(--fg)",
        bg: "var(--bg)",
        soft: "var(--soft)",
        rule: "var(--rule)",
        // /challenges 갤러리와 Button이 쓰는 이름
        background: token("--ink"),
        foreground: token("--paper"),
        muted: { DEFAULT: token("--ink-raised"), foreground: "#b0b8b2" },
        primary: { DEFAULT: token("--sage"), foreground: token("--ink") },
        secondary: token("--ink-raised"),
        border: "#3a413c"
      }
    }
  },
  plugins: [
    require("tailwindcss-animate"),
    // 경력 섹션을 가로로 고정해 보여줄 수 있는 환경
    plugin(({ addVariant }) => {
      addVariant(
        "pin",
        "@media (min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)"
      );
    })
  ]
};

export default config;
