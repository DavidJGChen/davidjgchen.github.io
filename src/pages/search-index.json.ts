// Build-time search index (adapted from astro-academia v2.0.0; MIT, see LICENSE-astro-academia.txt).
import type { APIRoute } from 'astro';
import { insertMultiple, save } from 'zbsearch';
import { publications } from '@/data/cv';
import { getBlogPosts } from '@/lib/blog';
import { createSearchDatabase } from '@/lib/search';
import { blogSearchContent, projectSearchUrl, sitePath } from '@/lib/search-records';
import { projectAnchor, sortByTimeDesc } from '@/lib/utils';

export const prerender = true;

export const GET: APIRoute = async () => {
  const base = import.meta.env.BASE_URL;
  const posts = await getBlogPosts();
  const records = [
    ...posts.map(post => ({
      id: `blog:${post.id}`,
      title: post.data.title,
      content: blogSearchContent(post.body ?? post.data.excerpt),
      category: 'blog',
      url: sitePath(base, `blog/${post.id}`),
    })),
    ...sortByTimeDesc(publications).flatMap(project => project.title.trim() ? [{
      id: `project:${projectAnchor(project)}`,
      title: project.title,
      content: project.abstract ?? '',
      category: 'project',
      url: projectSearchUrl(project.link, base, projectAnchor(project)),
    }] : []),
  ];
  const db = createSearchDatabase();
  await insertMultiple(db, records);
  return new Response(JSON.stringify(save(db)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
