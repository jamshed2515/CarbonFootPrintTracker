/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-green': '#10b981',
        'custom-gray': '#f9fafb',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'spin': 'spin 1s linear infinite',
      },
    },
  },
  plugins: [],
}
