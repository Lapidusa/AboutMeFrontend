/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './app.vue',
  ],
  theme: {
    darkMode: "class",
    extend: {
      colors: {
        'color-text':'var(--color-text)',
      },
      backgroundImage: {
        'gradient-background': 'var(--gradient-background)',
        'gradient-title': 'var(--gradient-title)',
      },
    }
  },
  plugins: [],
}
