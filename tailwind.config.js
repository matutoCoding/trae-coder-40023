/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        steel: {
          50: '#E8ECF1',
          100: '#C5CDD8',
          200: '#8B9BB3',
          300: '#5A6F8F',
          400: '#3A5070',
          500: '#1B2A4A',
          600: '#162240',
          700: '#111A33',
          800: '#0C1226',
          900: '#070A19',
        },
        amber: {
          400: '#E8C468',
          500: '#D4A843',
          600: '#B8912E',
        },
        industrial: {
          gray: '#3A3F47',
          light: '#4A5060',
          dark: '#252830',
        },
        status: {
          success: '#2ECC71',
          warning: '#E67E22',
          error: '#E74C3C',
          info: '#3498DB',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
