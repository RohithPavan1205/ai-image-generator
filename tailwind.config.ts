import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                studio: {
                    bg: "var(--bg-app)",
                    panel: "var(--bg-panel)",
                    card: "var(--bg-card)",
                    hover: "var(--bg-hover)",
                    border: "var(--border-subtle)",
                    highlight: "var(--border-highlight)",
                    text: {
                        primary: "var(--text-primary)",
                        secondary: "var(--text-secondary)",
                        tertiary: "var(--text-tertiary)",
                    }
                },
                accent: {
                    primary: "var(--accent-primary)",
                    secondary: "var(--accent-secondary)",
                },
                status: {
                    success: "var(--status-success)",
                    warning: "var(--status-warning)",
                    error: "var(--status-error)",
                }
            },
            backgroundImage: {
                'gradient-premium': "var(--accent-gradient)",
                'gradient-dark': "linear-gradient(to bottom, transparent, rgba(0,0,0,0.8))",
            },
            boxShadow: {
                'glow': "0 0 20px -5px var(--accent-glow)",
                'card': "0 4px 20px -2px rgba(0, 0, 0, 0.5)",
                'inner-light': "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
            },
            animation: {
                'fade-in': 'fadeIn 0.4s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
} satisfies Config;
