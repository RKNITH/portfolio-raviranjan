export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        clash: ['"Clash Display"', 'sans-serif'],
        cabinet: ['"Cabinet Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void: '#030712',
        ink: '#0a0f1e',
        blue: { DEFAULT: '#2563EB', light: '#3b82f6', dark: '#1d4ed8' },
        violet: { DEFAULT: '#7C3AED', light: '#8b5cf6' },
        cyan: { DEFAULT: '#06B6D4', light: '#22d3ee' },
        slate: { DEFAULT: '#1E293B', light: '#334155' },
        ghost: '#94A3B8',
        snow: '#F8FAFC',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spin 15s linear infinite reverse',
        aurora: 'aurora 8s ease-in-out infinite alternate',
        float: 'float 5s ease-in-out infinite',
        'float-delayed': 'float 5s ease-in-out infinite 2.5s',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        aurora: {
          '0%': { transform: 'translate(-30%, -30%) scale(1) rotate(0deg)', opacity: '0.4' },
          '50%': { transform: 'translate(10%, 10%) scale(1.2) rotate(90deg)', opacity: '0.6' },
          '100%': { transform: 'translate(30%, -10%) scale(0.9) rotate(180deg)', opacity: '0.3' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 20px 0px rgba(37,99,235,0.4)' },
          '50%': { boxShadow: '0 0 50px 10px rgba(37,99,235,0.7)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(40px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
