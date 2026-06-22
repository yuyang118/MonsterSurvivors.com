/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        apple: {
          blue: '#0071e3',
          ink: '#1d1d1f',
          muted: '#6e6e73',
          canvas: '#f5f5f7',
          line: '#d2d2d7'
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'SF Pro Text', 'Segoe UI', 'sans-serif']
      },
      boxShadow: {
        apple: '0 20px 60px rgba(0, 0, 0, 0.10)'
      }
    }
  },
  plugins: []
};
