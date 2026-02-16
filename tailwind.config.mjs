/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#54201e',
				accent: '#dcc57e',
				secondary: '#c5cdd3',
				background: '#ffffff',
				text: '#242424',
			},
			fontFamily: {
				sans: ['Inter', 'Montserrat', 'sans-serif'],
			},
		},
	},
	plugins: [],
}
