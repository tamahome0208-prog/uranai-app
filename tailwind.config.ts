import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F1',
        'pink-pastel': '#FFD7E1',
        lavender: '#C8B6FF',
        mint: '#B8F2D8',
        coral: '#FF8FA3',
        'dark-brown': '#3D2C2E',
      },
      fontFamily: {
        ja: ['"Zen Maru Gothic"', 'sans-serif'],
        en: ['Fredoka', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(255, 143, 163, 0.25)',
      },
    },
  },
  plugins: [],
};
export default config;
