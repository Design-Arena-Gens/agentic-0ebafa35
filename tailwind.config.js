/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--color-primary) / <alpha-value>)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        background: 'var(--color-background)',
        neutral: 'var(--color-neutral)'
      },
      borderRadius: {
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem'
      },
      boxShadow: {
        soft: '0 12px 32px -12px color-mix(in hsl, hsl(var(--color-primary)) 15%, transparent)',
        ring: '0 0 0 1px color-mix(in hsl, hsl(var(--color-primary)) 25%, transparent)'
      }
    }
  },
  plugins: [],
};
