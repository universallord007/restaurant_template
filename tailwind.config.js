/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          brand: '#CCFF00', // Electric Lime
          darkest: '#0F1115', // Deep Charcoal (Better than pure black)
          surface: '#1A1D23', // Card background
          light: '#F4F4F5',
        }
      },
    },
  },
  plugins: [],
}
module.exports = {
  theme: {
    extend: {
      colors: {
        gym: {
          brand: '#CCFF00', // Electric Lime
          dark: '#0A0A0B',  // Deep Obsidian
          surface: '#16181D', // Tech Gray
          accent: '#1E2028'
        }
      },
      boxShadow: {
        'glow': '0 0 20px rgba(204, 255, 0, 0.3)',
        'glow-strong': '0 0 40px rgba(204, 255, 0, 0.5)',
      },
      letterSpacing: {
        'ultra-tight': '-0.05em',
      }
    }
  }
}