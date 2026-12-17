import type { Config } from "tailwindcss"
export default {content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],theme:{extend:{colors:{brand:{ink:"#111110",muted:"#4A4843",bg:"#F6F3EC"},forge:{line:"#D9D3C7"}},fontFamily:{display:["var(--sans)"]}}}} satisfies Config
