/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', './App.tsx'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        glass: 'rgba(255,255,255,0.08)',
        stroke: 'rgba(255,255,255,0.14)',
        neon: {
          500: '#4DE2C6',
          600: '#2BD6B7'
        },
        aurora: {
          500: '#7C5CFF',
          600: '#5B3BFF'
        },
        rose: {
          500: '#FF4D7D'
        },
        sky: {
          500: '#39B8FF'
        },
        sun: {
          500: '#FFCC4A'
        }
      }
    }
  },
  plugins: []
};
