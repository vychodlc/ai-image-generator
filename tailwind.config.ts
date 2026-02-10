import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Minimalist Monochrome color palette - Pure black & white only
      colors: {
        background: '#FFFFFF',
        foreground: '#000000',
        muted: '#F5F5F5',
        mutedForeground: '#525252',
        accent: '#000000',
        accentForeground: '#FFFFFF',
        border: '#000000',
        borderLight: '#E5E5E5',
        card: '#FFFFFF',
        cardForeground: '#000000',
        ring: '#000000',
        // Keep standard colors for compatibility
        white: '#FFFFFF',
        black: '#000000',
      },
      // Serif typography for editorial elegance
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      // Zero border radius - Sharp geometric precision
      borderRadius: {
        none: '0px',
        // Override all default values to 0
        sm: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '0px',
      },
      // No shadows - Flat 2D design
      boxShadow: {
        none: 'none',
      },
      // Dramatic type scale for oversized headlines
      fontSize: {
        '9xl': ['10rem', { lineHeight: '1' }],
        '10xl': ['12rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
};

export default config;
