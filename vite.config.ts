import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
			},
			// Plain files for now, so the site runs on any hosting. This changes when login and the database arrive.
			adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html' }),
			// Set only by the GitHub Pages workflow, where the site lives in a subfolder. Empty everywhere else.
			paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` }
		})
	],
	test: { include: ['src/**/*.test.ts'] }
});
