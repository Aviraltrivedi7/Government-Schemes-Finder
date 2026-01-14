/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// Primary Palette (India Saffron)
				primary: {
					50: '#FFF9F0',
					100: '#FFF3E6',
					500: '#FF9933',
					600: '#E58829',
					700: '#CC7A24',
					DEFAULT: '#FF9933',
					foreground: '#FFFFFF',
				},
				// Secondary Palette (India Green)
				secondary: {
					100: '#E6F4E6',
					500: '#138808',
					600: '#0F6B06',
					DEFAULT: '#138808',
					foreground: '#FFFFFF',
				},
				// Neutral Palette
				neutral: {
					50: '#FAFAFA',
					100: '#F5F5F5',
					200: '#E0E0E0',
					400: '#9E9E9E',
					600: '#6B6B6B',
					800: '#2E2E2E',
					900: '#1A1A1A',
				},
				// Semantic Colors
				info: {
					100: '#E3F2FD',
					500: '#1976D2',
				},
				success: {
					100: '#E8F5E9',
					500: '#388E3C',
				},
				warning: {
					100: '#FFF3E0',
					500: '#F57C00',
				},
				error: {
					100: '#FFEBEE',
					500: '#D32F2F',
				},
				// Background
				background: '#FAFAFA',
				surface: '#FFFFFF',
				overlay: 'rgba(0, 0, 0, 0.6)',
			},
			fontFamily: {
				sans: ['Inter', 'Noto Sans', 'Segoe UI', 'system-ui', 'sans-serif'],
				'sans-hindi': ['Noto Sans Devanagari', 'Noto Sans', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono', 'Courier New', 'monospace'],
			},
			fontSize: {
				xs: '12px',
				sm: '14px',
				base: '16px',
				lg: '18px',
				xl: '20px',
				'2xl': '24px',
				'3xl': '32px',
				'4xl': '48px',
				'5xl': '64px',
			},
			spacing: {
				1: '4px',
				2: '8px',
				3: '12px',
				4: '16px',
				5: '20px',
				6: '24px',
				8: '32px',
				10: '40px',
				12: '48px',
				16: '64px',
				24: '96px',
			},
			borderRadius: {
				sm: '4px',
				md: '8px',
				lg: '12px',
				xl: '16px',
				full: '999px',
			},
			boxShadow: {
				sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
				md: '0 2px 8px rgba(0, 0, 0, 0.08)',
				lg: '0 4px 16px rgba(0, 0, 0, 0.12)',
				xl: '0 8px 24px rgba(0, 0, 0, 0.16)',
				focus: '0 0 0 3px rgba(255, 153, 51, 0.3)',
			},
			transitionDuration: {
				fast: '150ms',
				base: '250ms',
				slow: '400ms',
			},
			transitionTimingFunction: {
				standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
				decelerate: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
				accelerate: 'cubic-bezier(0.4, 0.0, 1, 1)',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
