/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        demoliciones: {
          "primary": "#f59e0b",           // amber-500 para CTAs
          "secondary": "#ea580c",         // orange-600 para acentos
          "accent": "#64748b",            // slate-500
          "neutral": "#1e293b",           // slate-800 para fondos oscuros
          "base-100": "#ffffff",          // fondo blanco
          "base-200": "#f8fafc",          // slate-50 para secciones alternas
          "base-300": "#e2e8f0",          // slate-200
          "info": "#3b82f6",              // azul
          "success": "#10b981",           // verde
          "warning": "#f59e0b",           // amarillo
          "error": "#ef4444",             // rojo
        },
      },
    ],
  },
}
