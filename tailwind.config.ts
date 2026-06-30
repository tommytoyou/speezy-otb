import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgba(129,6,2,1)',
        'slate-blue': 'rgba(128,143,180,1)',
        'site-black': 'rgba(0,0,0,1)',
      },
      fontFamily: {
        fjalla: ['Fjalla One', 'arial'],
        opensans: ['Open Sans', 'arial'],
      },
    },
  },
  plugins: [],
}
export default config
