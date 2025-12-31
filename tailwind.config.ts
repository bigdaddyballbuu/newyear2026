import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Prompt', 'sans-serif'],
        mono: ['Outfit', 'monospace'],
      },
      keyframes: {
        lantern: {
          '0%': { transform: 'translateY(110vh) scale(0.8)', opacity: '0' },
          '5%': { opacity: '1', transform: 'translateY(100vh) scale(0.9)' },
          '90%': { opacity: '0.8', transform: 'translateY(-10vh) scale(1)' },
          '100%': { transform: 'translateY(-20vh) scale(0.5)', opacity: '0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        twinkle: {
            '0%, 100%': { opacity: '1', transform: 'scale(1)' },
            '50%': { opacity: '0.3', transform: 'scale(0.8)' },
        }
      },
      animation: {
        lantern: 'lantern 25s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite'
      },
    },
  },
  plugins: []
} satisfies Config
