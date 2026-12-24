/* eslint-disable @typescript-eslint/no-require-imports */
import type { Config } from 'tailwindcss'

export const TABLET = 726
export const DESKTOP = 1024
export const LARGE_DESKTOP = 1377

// CSS 의 url() 에는 basePath 가 자동으로 붙지 않으므로 직접 붙인다. (스테이징: '/test_speller')
const publicUrl = (path: string) =>
  `url('${process.env.NEXT_BASE_PATH || ''}${path}')`

export default {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      tab: `${TABLET}px`,
      pc: `${DESKTOP}px`,
      'pc-lg': `${LARGE_DESKTOP}px`,
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      black: '#000000',
      slate: {
        100: '#F3F4F9',
        200: '#E9EAF2',
        300: '#B8B8BE',
        400: '#8C8B94',
        500: '#646468',
        600: '#292933',
      },
      blue: {
        100: '#C3CAFF',
        200: '#A4AEFF',
        300: '#6A7DFF',
        400: '#495EFF',
        500: '#3046EC',
      },
      red: {
        100: '#EE335C',
      },
      purple: {
        100: '#A02BEE',
      },
      green: {
        100: '#009666',
      },
      yellow: {
        400: '#f6e05e',
        500: '#ecc94b',
        600: '#d69e2e',
      },
    },
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        dark: {
          surface: '#363636',
          base: '#2B2B2B',
          elevated: '#424242',
          border: '#575757',
          subtle: '#878787',
          text: '#A3A3A3',
        },
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      backgroundImage: {
        'chevron-down': publicUrl('/icon/chevron-down.svg'),
        'icon-circle-arrow': publicUrl('/icon/icon-circle-arrow.svg'),
        'icon-history-back': publicUrl('/icon/icon-history-back.svg'),
        'icon-history-back-white': publicUrl('/icon/icon-history-back-w.svg'),
        'icon-info': publicUrl('/icon/icon-info.svg'),
        'icon-info-white': publicUrl('/icon/icon-info-w.svg'),
        'icon-menu': publicUrl('/icon/icon-menu.svg'),
        'icon-pencil': publicUrl('/icon/icon-pencil.svg'),
        'icon-question': publicUrl('/icon/icon-question.svg'),
        'icon-question-white': publicUrl('/icon/icon-question-w.svg'),
        'icon-send': publicUrl('/icon/icon-send.svg'),
        close: publicUrl('/close.svg'),
      },
      fontFamily: {
        pretendard: ['var(--font-pretendard)'],
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/container-queries'),
  ],
} satisfies Config
