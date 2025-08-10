/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        'color-text':'var(--color-text)',
      },
      backgroundImage: {
        'gradient-background': 'var(--color-background)',
        'gradient-title': 'var(--gradient-title)',
      },
    }
  },
  plugins: [],
}
