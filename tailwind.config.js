/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Tesla brand colors
      colors: {
        tesla: {
          red: {
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',
            600: '#E31E24', // Primary Tesla Red
            700: '#dc2626',
            800: '#b91c1c',
            900: '#991b1b',
          },
          blue: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
          },
          gray: {
            50: '#f9fafb',
            100: '#f3f4f6',
            200: '#e5e7eb',
            300: '#d1d5db',
            400: '#9ca3af',
            500: '#6b7280',
            600: '#4b5563',
            700: '#374151',
            800: '#1f2937',
            900: '#111827',
            950: '#0a0a0a',
          },
          dark: {
            primary: '#1a1a2e',
            secondary: '#16213e',
            accent: '#0f3460',
          }
        },
      },
      // Tesla gradients
      backgroundImage: {
        'tesla-primary': 'linear-gradient(135deg, #E31E24 0%, #dc2626 100%)',
        'tesla-secondary': 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        'tesla-dark': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        'tesla-card': 'linear-gradient(145deg, #374151 0%, #1f2937 100%)',
        'tesla-hero': 'linear-gradient(135deg, #111827 0%, #1f2937 50%, #374151 100%)',
      },
      // Custom breakpoints for Tesla dashboard responsive design
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        // Tesla-specific breakpoints
        'mobile': {'max': '767px'},
        'tablet': {'min': '768px', 'max': '1023px'},
        'desktop': {'min': '1024px'},
      },
      // Enhanced spacing for touch targets
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      // Minimum touch target sizes
      minHeight: {
        'touch': '44px',
      },
      minWidth: {
        'touch': '44px',
      },
      // Tesla typography
      fontFamily: {
        'tesla': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      // Tesla shadows
      boxShadow: {
        'tesla': '0 4px 6px -1px rgba(227, 30, 36, 0.1), 0 2px 4px -1px rgba(227, 30, 36, 0.06)',
        'tesla-lg': '0 10px 15px -3px rgba(227, 30, 36, 0.1), 0 4px 6px -2px rgba(227, 30, 36, 0.05)',
        'tesla-xl': '0 20px 25px -5px rgba(227, 30, 36, 0.1), 0 10px 10px -5px rgba(227, 30, 36, 0.04)',
        'tesla-inner': 'inset 0 2px 4px 0 rgba(227, 30, 36, 0.06)',
      },
      // Tesla animations
      animation: {
        'tesla-pulse': 'tesla-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'tesla-bounce': 'tesla-bounce 1s infinite',
        'tesla-fade-in': 'tesla-fade-in 0.5s ease-out',
        'tesla-slide-in': 'tesla-slide-in 0.3s ease-out',
      },
      keyframes: {
        'tesla-pulse': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '.5',
          },
        },
        'tesla-bounce': {
          '0%, 100%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'none',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
        'tesla-fade-in': {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
        'tesla-slide-in': {
          '0%': {
            transform: 'translateX(-100%)',
          },
          '100%': {
            transform: 'translateX(0)',
          },
        },
      },
    },
  },
  plugins: [],
}