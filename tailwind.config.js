/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand — tông màu ghi #8A8A8A
        brand: {
          50:  '#f7f7f7',
          100: '#f0f0f0',
          200: '#d4d4d4',
          300: '#b0b0b0',
          400: '#8A8A8A',   // ← màu chủ đạo
          500: '#6b6b6b',
          600: '#5a5a5a',
          700: '#3a3a3a',
          800: '#2a2a2a',
          900: '#1a1a1a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}


