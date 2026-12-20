// tailwind.config.js
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      backgroundImage: {
        'skills-gradient': 'linear-gradient(38.73deg, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 50%), linear-gradient(141.27deg, rgba(14, 165, 233, 0) 50%, rgba(14, 165, 233, 0.14) 100%)',
        'skills-gradient-light': 'linear-gradient(38.73deg, rgba(56, 189, 248, 0.18) 0%, rgba(56, 189, 248, 0) 50%), linear-gradient(141.27deg, rgba(14, 165, 233, 0) 50%, rgba(14, 165, 233, 0.15) 100%)',
      },
    },
  },
  plugins: [],
};
