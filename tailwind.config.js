// tailwind.config.js
export default {
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
theme: {
extend: {
colors: {
primary: "#E9A8C9",
secondary: "#8A4FFF",
accent: "#FFCEE6",
soft: "#FFF7FB",
dark: "#2A2A2A"
},
fontFamily: {
sans: ["Inter", "sans-serif"],
},
boxShadow: {
soft: "0 4px 14px rgba(0,0,0,0.08)",
},
transitionTimingFunction: {
smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
},
},
},
plugins: [],
};