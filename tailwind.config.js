/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        neon: '#caff37',
        neonDark: '#0b1507',
        panel: 'rgba(10,26,10,0.6)',
      },
      boxShadow: {
        glow: '0 0 20px rgba(202,255,55,0.3)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.45s ease both',
      },
    },
  },
  plugins: [],
}
