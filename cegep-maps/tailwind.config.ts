import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx,css}",
    ],
    theme: {
        colors: {
            transparent: "transparent",
            current: "currentColor",
            "cegep-maps": "#DEDEDE",
        },
    },
    plugins: [
        require("tailwindcss"),
        require("autoprefixer"),
        require("daisyui"),
        function ({
            addUtilities,
        }: {
            addUtilities: (
                utilities: Record<string, Record<string, string>>
            ) => void;
        }) {
            const newUtilities = {
                ".no-scrollbar::-webkit-scrollbar": {
                    display: "none",
                },
                ".no-scrollbar": {
                    "-ms-overflow-style": "none",
                    "scrollbar-width": "none",
                },
            };
            addUtilities(newUtilities);
        },
    ],
    daisyui: {
        themes: false,
        darkTheme: "dark",
        base: true,
        styled: true,
        utils: true,
        prefix: "",
        logs: true,
        themeRoot: ":root",
    },
};

export default config;
