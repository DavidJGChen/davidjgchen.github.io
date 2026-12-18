import { getCollection } from 'astro:content'

// The blog is hidden until at least one post exists in src/content/BlogPosts/.
// Checking the files directly avoids Astro's "collection is empty" warnings
// and keeps an empty /blog/1 page out of the build and sitemap.
const postFiles = import.meta.glob('/src/content/BlogPosts/**/*.md')

export const hasBlogPosts = Object.keys(postFiles).length > 0

export async function getBlogPosts() {
	return hasBlogPosts ? getCollection('blog') : []
}
