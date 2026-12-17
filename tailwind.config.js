/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pure: '#FFFFFF',
        surface: '#F5F8FF',
        navy: '#14213D',
        royal: '#4169E1',
        skyaccent: '#38BDF8',
        hairline: '#E6ECF5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(20, 33, 61, 0.08)',
        card: '0 4px 20px -4px rgba(20, 33, 61, 0.05), 0 1px 3px rgba(20, 33, 61, 0.03)',
        glow: '0 12px 32px -8px rgba(65, 105, 225, 0.18)',
      },
    },
  },
  plugins: [],
};
