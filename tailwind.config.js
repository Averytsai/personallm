/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 簡潔明亮風格配色
        'nb-bg': '#ffffff',
        'nb-bg-alt': '#f8fafc',
        'nb-surface': '#ffffff',
        'nb-surface-light': '#f1f5f9',
        'nb-primary': '#0ea5e9',
        'nb-primary-light': '#38bdf8',
        'nb-primary-dark': '#0284c7',
        'nb-accent': '#06b6d4',
        'nb-text': '#1e293b',
        'nb-text-muted': '#64748b',
        'nb-border': '#e2e8f0',
        'nb-border-light': '#f1f5f9',
        'nb-success': '#22c55e',
        'nb-warning': '#f59e0b',
        'nb-error': '#ef4444',
      },
      fontFamily: {
        sans: ['Noto Sans TC', 'system-ui', 'sans-serif'],
        display: ['Noto Sans TC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
        'slide-in-right': 'slideInRight 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 16px rgba(0, 0, 0, 0.08)',
        'large': '0 8px 32px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
