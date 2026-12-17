/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#F7F4EE',
          raised: '#FCFAF5',
          sunken: '#EFEAE1',
        },
        ink: {
          DEFAULT: '#1A1A17',
          secondary: '#3D3A33',
          muted: '#5F5B52',
        },
        rule: '#DCD6C9',
        accent: {
          DEFAULT: '#A63A24',
          press: '#8A2E1B',
        },
      },
    },
  },
  plugins: [],
}
