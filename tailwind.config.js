/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        german: { black: '#000000', red: '#DD0000', gold: '#FFCE00', dark: '#1a1a2e', card: '#16213e' },
      },
    },
  },
  plugins: [],
}
