/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a3a7a',
          dark: '#0f2656',
          light: '#2a52a8',
        },
        accent: {
          DEFAULT: '#d4a017',
          dark: '#b8890f',
          light: '#f0c040',
        },
        neutral: {
          dark: '#1a1a1a',
          light: '#f5f5f5',
        },
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
