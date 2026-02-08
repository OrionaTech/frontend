module.exports = {
  purge: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        premium: {
          bg: '#0a0b14',
          card: 'rgba(255,255,255,0.05)',
          cyan: '#06b6d4',
          blue: '#2563eb',
          buyFrom: '#22c55e',
          buyTo: '#059669',
          sellFrom: '#ef4444',
          sellTo: '#e11d48'
        }
      },
      boxShadow: {
        premium: '0 20px 60px rgba(0,0,0,0.35)',
      },
      backdropBlur: {
        xl: '24px',
      },
    },
  },
  variants: {
    extend: {
      scale: ['hover'],
      borderOpacity: ['hover'],
      backgroundOpacity: ['hover'],
    },
  },
  plugins: [],
};
