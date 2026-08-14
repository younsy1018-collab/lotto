/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lotto: {
          yellow: '#FBC400',
          blue: '#69C8F2',
          red: '#FF7272',
          gray: '#AAAAAA',
          green: '#B0D840',
        }
      },
      boxShadow: {
        'ball': 'inset -4px -4px 6px rgba(0,0,0,0.3), inset 3px 3px 6px rgba(255,255,255,0.7), 2px 4px 8px rgba(0,0,0,0.2)',
      }
    },
  },
  plugins: [],
}
