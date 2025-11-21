import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#6366f1", // Indigo 500
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#1e293b", // Slate 800
                    foreground: "#f8fafc",
                },
                accent: {
                    DEFAULT: "#ec4899", // Pink 500
                    foreground: "#ffffff",
                },
                card: {
                    DEFAULT: "rgba(30, 41, 59, 0.7)", // Glassy Slate 800
                    foreground: "#f8fafc",
                },
                success: "#22c55e",
                warning: "#eab308",
                danger: "#ef4444",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
