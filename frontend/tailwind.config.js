/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        surface: {
          0: '#09090b',
          1: '#0f0f12',
          2: '#18181b',
          3: '#1f1f23',
          4: '#27272a',
        },
        border: {
          DEFAULT: '#27272a',
          subtle: '#1f1f23',
          strong: '#3f3f46',
        },
        text: {
          primary: '#fafafa',
          secondary: '#a1a1aa',
          tertiary: '#71717a',
          muted: '#52525b',
        },
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          muted: 'rgba(59, 130, 246, 0.12)',
          text: '#60a5fa',
        },
        success: { DEFAULT: '#22c55e', muted: 'rgba(34, 197, 94, 0.12)', text: '#4ade80' },
        warning: { DEFAULT: '#f59e0b', muted: 'rgba(245, 158, 11, 0.12)', text: '#fbbf24' },
        error: { DEFAULT: '#ef4444', muted: 'rgba(239, 68, 68, 0.12)', text: '#f87171' },
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgb(0 0 0 / 0.3), 0 1px 3px 0 rgb(0 0 0 / 0.15)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.4)',
        'elevated': '0 8px 24px 0 rgb(0 0 0 / 0.5)',
      },
      borderRadius: {
        'card': '8px',
      },
    },
  },
  plugins: [],
};
