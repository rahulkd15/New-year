/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1B1B2F', soft: '#4A4A63', mute: '#7B7B93' },
        paper: { DEFAULT: '#F7F6F9', card: '#FFFFFF', line: '#E7E5EE' },
        brand: { 50: '#EEF0FF', 100: '#E0E4FF', 500: '#5B5BF0', 600: '#4A47E0', 700: '#3C38BF' },
        gold: { 400: '#E8BD5B', 500: '#D9A441' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(27,27,47,.04), 0 4px 16px -6px rgba(27,27,47,.08)',
        lift: '0 2px 4px rgba(27,27,47,.05), 0 18px 40px -16px rgba(27,27,47,.22)',
      },
      keyframes: {
        drift: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        twinkle: { '0%,100%': { opacity: '.25' }, '50%': { opacity: '1' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        drift: 'drift 7s ease-in-out infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        rise: 'rise .45s ease-out both',
      },
    },
  },
  plugins: [],
};
