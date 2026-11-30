import { getPostsMetadata } from '#lib/posts/index.ts';

export const load = async () => {
	const posts = await getPostsMetadata();
	return {
		title: 'Blog',
		posts
	};
};
