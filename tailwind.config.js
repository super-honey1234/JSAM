/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                deepPurple: '#240046',
                hotPink: '#ff006e',
                cupidRed: '#ff0033',
                brightGold: '#ffbe0b',
                sunsetOrange: '#fb5607',
                champagne: '#ffecd1',
                // New Cosmic Palette
                cosmicBlack: '#050510',
                nebulaViolet: '#1a0b2e',
                stardust: '#ffffff',
                softPink: '#ffadad',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'twinkle': 'twinkle 4s ease-in-out infinite',
                'fade-in': 'fadeIn 1.5s ease-out forwards',
                'shooting-star': 'shootingStar 2s ease-in-out forwards',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 12s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                twinkle: {
                    '0%, 100%': { opacity: '0.3' },
                    '50%': { opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                shootingStar: {
                    '0%': { transform: 'translateX(0) translateY(0) scale(1)', opacity: '1' },
                    '70%': { opacity: '1' },
                    '100%': { transform: 'translateX(300px) translateY(-300px) scale(0)', opacity: '0' },
                }
            }
        },
    },
    plugins: [],
}
