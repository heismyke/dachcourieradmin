import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}', './tests/**/*.{ts,vue}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--dach-text-primary)',
        muted: 'var(--dach-text-muted)',
        line: 'var(--dach-border-light)',
        soft: 'var(--dach-surface-page)',
        panel: 'var(--dach-surface-card)',
        brand: 'var(--dach-blue-600)',
        accent: 'var(--dach-sky-500)',
        danger: 'var(--dach-danger-500)',
      },
      borderRadius: {
        DEFAULT: 'var(--dach-radius-md)',
      },
      boxShadow: {
        dach: 'var(--dach-shadow-md)',
      },
      fontFamily: {
        sans: ['var(--dach-font-sans)'],
        display: ['var(--dach-font-display)'],
      },
    },
  },
  plugins: [],
} satisfies Config
