/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'camo-dark': '#1a2a1a',
                'camo-darker': '#152515',
                'camo-card': '#2d3a28',
                'camo-border': '#4a6a3a',
                'camo-accent': '#7cb518',
                'camo-light': '#8ed070',
                'camo-gold': '#ffd700',
                'camo-pink': '#ff6b9d',
            },
            fontFamily: {
                pixel: ['"Press Start 2P"', 'cursive'],
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'bounce-slow': 'bounce 2s ease-in-out infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'wiggle': 'wiggle 0.5s ease-in-out infinite',
                'slide-in': 'slide-in 0.3s ease-out forwards',
                'sparkle': 'sparkle 1s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '0.5' },
                    '50%': { opacity: '1' },
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                },
                'slide-in': {
                    from: { transform: 'translateX(-20px)', opacity: '0' },
                    to: { transform: 'translateX(0)', opacity: '1' },
                },
                sparkle: {
                    '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
                    '50%': { transform: 'scale(1.2) rotate(180deg)' },
                },
            },
        },
    },
    plugins: [],
};
