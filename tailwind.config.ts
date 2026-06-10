import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#F5F1EB',
          dim: '#dfd9d6',
          bright: '#fff8f5',
          container: {
            lowest: '#ffffff',
            low: '#f9f2ef',
            DEFAULT: '#f3edea',
            high: '#ede7e4',
            highest: '#e7e1de',
          },
        },
        primary: {
          DEFAULT: '#443425',
          container: '#5c4a3a',
          fixed: '#f8dec8',
          'fixed-dim': '#dbc2ad',
        },
        secondary: {
          DEFAULT: '#446371',
          container: '#c4e5f5',
        },
        accent: {
          teal: '#A8C8D8',
        },
        outline: {
          DEFAULT: '#80756d',
          variant: '#d1c4bb',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      fontSize: {
        'display-lg': [
          '64px',
          {
            lineHeight: '72px',
            letterSpacing: '-0.02em',
            fontWeight: '700',
          },
        ],
        'display-lg-mobile': [
          '40px',
          {
            lineHeight: '48px',
            letterSpacing: '-0.01em',
            fontWeight: '700',
          },
        ],
        'headline-lg': ['48px', { lineHeight: '56px', fontWeight: '600' }],
        'headline-md': ['32px', { lineHeight: '40px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-lg': [
          '14px',
          {
            lineHeight: '20px',
            letterSpacing: '0.05em',
            fontWeight: '600',
          },
        ],
        'label-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '64px',
      },
    },
  },
  plugins: [],
} satisfies Config
