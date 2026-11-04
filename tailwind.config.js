/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1080px',
      xl: '1440px',
    },
    extend: {
      fontFamily: {
        sans: ['"duolingo-sans"', '"Nunito"', 'sans-serif'],
        feather: ['"feather"', '"Nunito"', 'sans-serif'],
        nunito: ['"Nunito"', 'sans-serif'],
      },
      colors: {
        duo: {
          green: '#58CC02',
          greenHover: '#61E002',
          greenShadow: '#58A700',
          lightGreenText: '#A5ED6E',
          lightGreenFill: '#D7FFB8',
          blue: '#1CB0F6',
          eel: '#4B4B4B',
          wolf: '#777777',
          hare: '#AFAFAF',
          swan: '#E5E5E5',
          polar: '#F7F7F7',
          navy: '#042C60',
          superBg: '#100F3E',
          superDarkText: '#000437',
        }
      }
    },
  },
  plugins: [],
}
