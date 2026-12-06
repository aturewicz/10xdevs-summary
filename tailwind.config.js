/** @type {import('tailwindcss').Config} */
module.exports = {
  // Klasy są też w szablonach JS wewnątrz index.html (weeksData, renderWeeks), więc skanujemy cały plik
  content: ['./index.html'],
  theme: { extend: {} },
  plugins: [],
};
