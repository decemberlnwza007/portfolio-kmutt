/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/app/**/*.{js,jsx,ts,tsx,mdx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
    './src/pages/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: { sans: ['Kanit', 'system-ui', 'sans-serif'] },
      colors: {
        kmutt: { DEFAULT: '#F37021', dark: '#C94E0E', pale: '#FFF3E8' },
      },
    },
  },
  plugins: [],
};
