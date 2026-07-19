/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141414',
        paper: '#faf9f7',
        accent: '#2563eb',
        dawn: '#F2A65A',
        blush: '#C98FB0',
        twilight: '#5B4B7A',
        glacier: '#EDEFF2',
        'shadow-blue': '#9FB4C7',
        lake: '#3E7C8A',
        pine: '#2F4A3C',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
