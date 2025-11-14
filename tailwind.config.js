/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-manrope)', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'Courier New', 'monospace'],
      },
      // Warna brand sekarang didefinisikan inline via @theme di globals.css (Tailwind v4 CSS-first).
    },
  },
  plugins: [],
};
