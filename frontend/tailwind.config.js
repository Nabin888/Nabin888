module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        cloudMove: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100vw)' },
        },
      },
      animation: {
        'cloud-slow': 'cloudMove 60s linear infinite',
        'cloud-medium': 'cloudMove 40s linear infinite',
        'cloud-fast': 'cloudMove 25s linear infinite',
      },
    },
  },
  plugins: [],
};
