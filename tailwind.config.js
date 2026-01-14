/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0EA5E9", // Sky 500
                secondary: "#14B8A6", // Teal 500
                medical: {
                    50: '#F0F9FF',
                    100: '#E0F2FE',
                    900: '#0C4A6E',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
