export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        green: { light: '#6dff6d', DEFAULT: '#22c55e', dark: '#15803d' },
        dark:  { DEFAULT: '#060606', 2: '#0e0e0e', 3: '#161616' }
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
    },
  },
}