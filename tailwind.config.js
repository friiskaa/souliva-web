/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'sm': '480px',
        'md': '768px',
        'lg': '976px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        SOULbeige: "#F4EFE8", //Background Utama 
        SOULcream: "#FAF9F6", //Alternatif Background
        SOULsage: "#4B5D52", // Heading, logo, tombol utama
        SOULblush: "#BA988C", // Accent / hover effect / highlight kecil (Soft Blush)
        SOULcharcoal: "#2F2F2F", // Teks isi
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"], // default
        souliva: ["var(--font-outfit)", "sans-serif"], // alias khusus brand
      },
    },
  },
  plugins: [],
}

