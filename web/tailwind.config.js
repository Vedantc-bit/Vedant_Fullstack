/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0B0C10',
        panel: 'rgba(20, 22, 30, 0.6)',
        'panel-border': 'rgba(255, 255, 255, 0.05)',
        accent: {
          blue: '#4A90E2',
          purple: '#7b42ff',
          red: '#ff3b6a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      }
    },
  },
  plugins: [],
}
