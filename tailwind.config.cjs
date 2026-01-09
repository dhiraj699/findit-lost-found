module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,css}",
    "./app/**/*.{js,jsx,ts,tsx,css}",
    "./styles/**/*.{css,scss}"
  ],
  theme: { extend: {} },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-radix'),
  ],
}