import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F3A",
        nearWhite: "#F7F9FC",
        status: {
          amber: "#F59E0B",
          red: "#DC2626",
          green: "#16A34A",
          slate: "#64748B",
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
      fontSize: {
        // Enforcing aggressive readability: nothing below 15px.
        xs: ['15px', '20px'],
        sm: ['16px', '22px'],
        base: ['18px', '24px'],
        lg: ['20px', '28px'],
        xl: ['24px', '32px'],
        '2xl': ['30px', '38px'],
        '3xl': ['36px', '44px'],
      },
    },
  },
  plugins: [],
};
export default config;
