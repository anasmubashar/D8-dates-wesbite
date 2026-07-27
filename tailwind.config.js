/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Surface tokens
        'surface': '#fcf9f3',
        'surface-dim': '#dcdad4',
        'surface-bright': '#fcf9f3',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f6f3ed',
        'surface-container': '#f0eee8',
        'surface-container-high': '#ebe8e2',
        'surface-container-highest': '#e5e2dc',
        'surface-variant': '#e5e2dc',
        'surface-tint': '#87503d',
        'on-surface': '#1c1c18',
        'on-surface-variant': '#52443f',
        'inverse-surface': '#31312d',
        'inverse-on-surface': '#f3f0ea',
        // Primary (Deep Brown)
        'primary': '#42190a',
        'on-primary': '#ffffff',
        'primary-container': '#5d2e1d',
        'on-primary-container': '#d8957e',
        'primary-fixed': '#ffdbcf',
        'primary-fixed-dim': '#feb69d',
        'on-primary-fixed': '#350f03',
        'on-primary-fixed-variant': '#6b3927',
        'inverse-primary': '#feb69d',
        // Secondary (Deep Burgundy)
        'secondary': '#b8193f',
        'on-secondary': '#ffffff',
        'secondary-container': '#fe516e',
        'on-secondary-container': '#5b0018',
        'secondary-fixed': '#ffdadb',
        'secondary-fixed-dim': '#ffb2b8',
        'on-secondary-fixed': '#40000e',
        'on-secondary-fixed-variant': '#91002c',
        // Tertiary (Warm Sand)
        'tertiary': '#2f240a',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#46391e',
        'on-tertiary-container': '#b5a380',
        'tertiary-fixed': '#f5e0ba',
        'tertiary-fixed-dim': '#d8c49f',
        'on-tertiary-fixed': '#241a03',
        'on-tertiary-fixed-variant': '#534529',
        // Outline
        'outline': '#85736e',
        'outline-variant': '#d7c2bc',
        // Background
        'background': '#fcf9f3',
        'on-background': '#1c1c18',
        // Error
        'error': '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
      },
      fontFamily: {
        headline: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
