/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00b38f',
        secondary: '#0066cc',
        background: '#f8f9fa',
        userBubble: '#0066cc',
        botBubble: '#e9ecef',
        textColor: '#2d3748',
      },
    },
  },
  plugins: [],
}