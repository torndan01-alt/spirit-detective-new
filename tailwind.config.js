/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-purple': '#DDA0DD',
        'dark-purple': '#1A0033',
        'deep-purple': '#300040',
        'light-purple': '#E0BBE4',
        'accent-green': '#00FFAA',
        'glow-purple': '#DDA0DD80',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon-glow': '0 0 15px #DDA0DD, 0 0 30px #DDA0DD60',
        'neon-hover': '0 0 25px #DDA0DD, 0 0 50px #DDA0DD80',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px #DDA0DD60' },
          '50%': { boxShadow: '0 0 30px #DDA0DD' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}