/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gta: {
          purple: '#6D28D9',
          'purple-deep': '#4C1D95',
          'purple-bright': '#A855F7',
          pink: '#FF2E93',
          'pink-soft': '#F472B6',
          orange: '#FB923C',
          'orange-deep': '#F97316',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        gta: ['"Pricedown Bl"', '"Pricedown"', '"Tilt Neon"', 'sans-serif'],
        neon: ['"Tilt Neon"', '"Plus Jakarta Sans"', 'sans-serif'],
        script: ['"Yellowtail"', 'cursive'],
        deco: ['"Poiret One"', '"Tilt Neon"', 'sans-serif'],
      },
      boxShadow: {
        'neon-pink': '0 10px 30px -5px rgba(255, 46, 147, 0.45)',
        'neon-purple': '0 10px 30px -5px rgba(168, 85, 247, 0.45)',
        'neon-sunset': '0 10px 30px -5px rgba(251, 146, 60, 0.4)',
      },
    },
  },
  plugins: [],
};
