import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#131211',
        surface: '#1c1b19',
        ink: '#f0ece6',
        muted: '#aba59c',
        accent: '#f26b4f',
      },
      fontFamily: {
        mono: ['var(--mono)'],
      },
    },
  },
  plugins: [],
};

export default config;
