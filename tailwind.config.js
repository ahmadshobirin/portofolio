/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        elegant: {
          '50': '#F7F5F1',
          '100': '#ECE9E3',
          '200': '#DDD9D1',
          '300': '#C6C2BA',
          '400': '#B0AEA9',
          '500': '#9A9A9A',
          '600': '#6B6B6B',
          '700': '#3D3D3D',
          '800': '#232323',
          '900': '#111111',
          '950': '#0A0A0A',
        },
        accent: {
          '50': '#F7F5F1',
          '100': '#ECE9E3',
          '200': '#DDD9D1',
          '300': '#B0AEA9',
          '400': '#9A9A9A',
          '500': '#6B6B6B',
          '600': '#111111',
          '700': '#3D3D3D',
          '800': '#232323',
          '900': '#111111',
          '950': '#0A0A0A',
        },
      },
      backgroundImage: {
        'gradient-elegant': 'linear-gradient(135deg, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}