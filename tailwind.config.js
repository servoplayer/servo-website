/** @type {import('tailwindcss').Config} */
const { addDynamicIconSelectors } = require('@iconify/tailwind');
const { addIconSelectors } = require('@iconify/tailwind');

// Every color resolves to a CSS variable in src/index.css, so the light and
// dark themes switch with <html data-theme="light|dark">.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./index.html",
     "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        card: token('card'),
        'surface-2': token('surface-2'),
        navy: token('navy'),
        line: token('line'),
        'line-strong': token('line-strong'),
        fg: token('fg'),
        muted: token('muted'),
        subtle: token('subtle'),
        brand: { DEFAULT: token('brand'), hover: token('brand-hover') },
        electric: token('electric'),
        success: token('success'),
        whatsapp: token('whatsapp'),
        danger: token('danger'),
        warning: token('warning'),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 600ms ease-out both',
      },
    },
  },
  plugins: [
    require('flowbite/plugin'),
    addDynamicIconSelectors(),
    addIconSelectors(['mdi', 'mdi-light']),
    require('@iconify/tailwind'),
  ],
}
