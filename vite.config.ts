import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { anchors } from '@mdsvex/plugin-anchors';

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		mdsvex({
			extensions: ['.svx', '.md'],
			plugins: [anchors()],
			heading_ids: true,
			smart_punctuation: true
		}),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			}),
			alias: { $posts: 'src/posts' },
			experimental: { remoteFunctions: true }
		})
	]
});
