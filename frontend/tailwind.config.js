/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            colors: {
                // OU Brand Colors
                ou: {
                    crimson: {
                        DEFAULT: '#841617',
                        dark: '#4E0002',
                        light: '#9D1F20',
                        hover: '#6B1213',
                        active: '#520E0F',
                    },
                    sky: {
                        DEFAULT: '#BCDCEB',
                        light: '#D4E8F3',
                        dark: '#8FC4DC',
                    },
                    leaf: {
                        DEFAULT: '#8CA57D',
                        light: '#A8BF96',
                        dark: '#6B8360',
                    },
                    stone: {
                        DEFAULT: '#BEB4A5',
                        light: '#D4CCC0',
                        dark: '#A39A8A',
                    },
                    gray: {
                        DEFAULT: '#323232',
                        light: '#F0F0F0',
                    },
                },
                // Semantic Colors
                success: {
                    DEFAULT: '#8CA57D',
                    light: '#A8BF96',
                    dark: '#6B8360',
                },
                warning: {
                    DEFAULT: '#F59E0B',
                    light: '#FCD34D',
                    dark: '#D97706',
                },
                error: {
                    DEFAULT: '#DC2626',
                    light: '#F87171',
                    dark: '#B91C1C',
                },
                info: {
                    DEFAULT: '#BCDCEB',
                    light: '#D4E8F3',
                    dark: '#8FC4DC',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Inter Tight', 'Inter', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
                'h1': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
                'h2': ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
                'h3': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
                'h4': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
                'h5': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
                'h6': ['1rem', { lineHeight: '1.5', fontWeight: '500' }],
                'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
                'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
                'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
                'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
            },
            spacing: {
                'xs': '0.25rem',
                'sm': '0.5rem',
                'md': '1rem',
                'lg': '1.5rem',
                'xl': '2rem',
                '2xl': '2.5rem',
                '3xl': '3rem',
                '4xl': '4rem',
                '5xl': '5rem',
                '6xl': '6rem',
            },
            borderRadius: {
                'sm': '0.25rem',
                'md': '0.375rem',
                'lg': '0.5rem',
                'xl': '0.75rem',
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            boxShadow: {
                'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
                'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
            },
            transitionDuration: {
                'fast': '150ms',
                'normal': '200ms',
                'slow': '300ms',
            },
            transitionTimingFunction: {
                'default': 'cubic-bezier(0.4, 0, 0.2, 1)',
                'in': 'cubic-bezier(0.4, 0, 1, 1)',
                'out': 'cubic-bezier(0, 0, 0.2, 1)',
            },
        },
    },
    plugins: [],
}
