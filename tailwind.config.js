/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"SF Pro Display"', 'system-ui', 'sans-serif'],
        sans: ['"SF Pro Text"', 'system-ui', 'sans-serif'],
      },
      colors: {
        'brand-base': '#0F172A',
        'brand-muted': '#CBD5F5',
        'brand-accent': '#6D6FDA',
        'brand-accent-dark': '#4F46E5',
        'brand-surface': '#F8FAFF',
        'brand-card': '#FFFFFF',
        'brand-border': '#E2E8F0',
        'priority-high': '#F97375',
        'priority-medium': '#FACC15',
        'priority-low': '#34D399',
      },
      boxShadow: {
        card: '0 12px 30px -12px rgba(79, 70, 229, 0.35)',
      },
      backgroundImage: {
        'subtle-radial': 'radial-gradient(circle at top, rgba(109, 111, 218, 0.25), transparent 55%)',
        'brand-gradient': 'linear-gradient(135deg, #6D6FDA, #4F46E5)',
      },
    },
  },
  plugins: [],
}
