/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5F0E8',
          surface: '#FAF6EE',
          beige: '#E9DFD0',
          border: '#D8CBB9',
        },
        espresso: {
          DEFAULT: '#2B211B',
          muted: '#76685C',
          coffee: '#8B6246',
          'coffee-hover': '#734F37',
          bg: '#1B1714',
          alt: '#231C18',
          card: '#2B221D',
          elevated: '#392D26',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'editorial-sm': '0 2px 10px -2px rgba(43, 33, 27, 0.06)',
        'editorial': '0 10px 30px -12px rgba(43, 33, 27, 0.10)',
        'editorial-lg': '0 20px 44px -16px rgba(43, 33, 27, 0.14)',
      },
    },
  },
  plugins: [],
}
