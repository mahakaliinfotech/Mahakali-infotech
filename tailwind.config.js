/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#ffffff',
        surface: '#f6f7f9',
        border: '#e4e7ec',
        ink: {
          50: '#f8fafc',
          100: '#eef1f5',
          300: '#cbd3dd',
          500: '#667085',
          700: '#37414f',
          900: '#111827',
        },
        circuit: {
          50: '#eef4ff',
          100: '#dbe6fe',
          500: '#2f6feb',
          600: '#2258c7',
          700: '#1b459c',
        },
        electric: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
        success: {
          50: '#ecfdf3',
          500: '#12b76a',
        },
        error: {
          50: '#fef3f2',
          500: '#f04438',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 24, 39, 0.04), 0 4px 12px rgba(17, 24, 39, 0.06)',
        'card-hover': '0 2px 4px rgba(17, 24, 39, 0.06), 0 12px 24px rgba(17, 24, 39, 0.14)',
        glow: '0 0 24px rgba(47, 111, 235, 0.25)',
        'glow-lg': '0 0 48px rgba(47, 111, 235, 0.30)',
        'glow-amber': '0 0 24px rgba(245, 158, 11, 0.30)',
        glass: '0 8px 32px rgba(17, 24, 39, 0.12), inset 0 1px 0 rgba(255,255,255,0.6)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-mesh': 'radial-gradient(at 40% 20%, hsla(215,100%,70%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,0.10) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,100%,93%,0.10) 0px, transparent 50%)',
        'hero-grid': 'linear-gradient(rgba(47,111,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(47,111,235,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'hero-grid': '40px 40px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(47,111,235,0.3)' },
          '50%': { boxShadow: '0 0 24px rgba(47,111,235,0.6)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-up': 'fade-up 0.5s ease-out forwards',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
