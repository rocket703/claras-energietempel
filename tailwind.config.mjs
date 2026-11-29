import typography from '@tailwindcss/typography';

// Farbwelt: Kalkstein statt Creme, Waldgrün und das Gold des Lebensbaums aus dem Flyer.
// Gold (gold-500) nur für Grafik – als Schrift gold-700 verwenden (Kontrast ≥ 4,5:1).
// Bei Änderung auch site.themeColor in src/config/site.ts anpassen.

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,md}'],
  theme: {
    extend: {
      colors: {
        stone: {
          DEFAULT: '#edeee7', // Seitenhintergrund
          deep: '#e2e4da',
          light: '#f8f8f3', // Flächen
        },
        forest: {
          DEFAULT: '#1e3a2a', // dunkle Bänder, Footer
          deep: '#162c20',
        },
        moss: {
          DEFAULT: '#3f6a4b', // Überschriften, Buttons
          dark: '#335a3e',
          light: '#d7e1d4',
        },
        gold: {
          200: '#e6d8b8',
          300: '#d6bf8f',
          500: '#b08a4e',
          700: '#7a5c2e',
        },
        // Rahmen von Eingabefeldern/Buttons: ≥ 3:1 zu Weiß und Kalkstein (WCAG 1.4.11)
        field: '#7a807b',
        ink: {
          DEFAULT: '#1c231e',
          muted: '#525a53',
        },
      },
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
        sans: ['"Atkinson Hyperlegible Next Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Skala 1,25 auf 18 px Grundgröße; Laufweite je Größe (groß enger, klein weiter)
        sm: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        base: ['1.125rem', { lineHeight: '1.65' }],
        lg: ['1.3125rem', { lineHeight: '1.55' }],
        xl: ['1.625rem', { lineHeight: '1.3', letterSpacing: '-0.005em' }],
        '2xl': ['2.0625rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        '3xl': ['2.5625rem', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        '4xl': ['3.25rem', { lineHeight: '1.06', letterSpacing: '-0.02em' }],
        '5xl': ['4.0625rem', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        '6xl': ['5.0625rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
      },
      borderRadius: {
        // Hierarchie: kleine Elemente eng, große Flächen weich
        sm: '0.5rem',
        md: '0.875rem',
        lg: '1.5rem',
        xl: '2.25rem',
      },
    },
  },
  plugins: [typography],
};
