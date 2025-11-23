/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // --- CORREGIDO: Colores de la Paleta de Figma ---
      colors: {
        // Mapeo de los nombres que ya usamos a los colores de tu Figma
        'finagro-blue': '#4338ca', // 'Primary-500' de tu captura
        'finagro-dark': {
          900: '#111827', // 'Greyscale-900' (Fondo de página)
          800: '#1f2937', // 'Greyscale-800' (Fondo de tarjeta)
          700: '#374151', // 'Greyscale-700' (Fondo de input)
          600: '#6b7280', // 'Greyscale-500' (Botón Cancelar)
        }
      },
      // --- Fin de Colores ---
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};