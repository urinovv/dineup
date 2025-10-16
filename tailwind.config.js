/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                'toBottom': 'linear-gradient(135deg, #d9d9d9, #110B08, #110B08, #110B08, #d9d9d9)',
                'radialGr': 'radial-gradient(50% 50% at 50% 50%, #a29d9433 0, #a29d9400 100%)',
                'restaurants': 'linear-gradient(135deg, red 20%, #2a1412, red 90%)',
                'guests': 'linear-gradient(45deg, #faf4e699 25%, #1a1a1a, #faf4e699 75%)',
                'footer': 'linear-gradient(45deg, #faf4e699 20%, #110B08, #faf4e699 85%)'
            },
            backgroundColor: {
                'dark-half': '#26262680',
                'blur': 'rgba(0, 0, 0, 0.7)',
                'fourth': 'rgba(0, 0, 0, 0.8)',
            },
            colors: {
                'gray-half': '#FAF4E6',
            },
            fontFamily: {
                'inter': 'Inter, sans-serif',
            },
        },
    },
    plugins: [],
}
