/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          terracotta: {
            DEFAULT: '#C2703D',
            light: '#D4735E',
            dark: '#A55A30',
          },
          cream: {
            DEFAULT: '#F5F1ED',
            light: '#FAF8F6',
          },
          charcoal: {
            DEFAULT: '#1a1a1a',
            light: '#2a2a2a',
          },
          warm: {
            gray: '#6B6B6B',
            beige: '#E8E0D8',
          }
        },
        fontFamily: {
          garamond: ['"Cormorant Garamond"', 'serif'],
          inter: ['"Inter"', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
