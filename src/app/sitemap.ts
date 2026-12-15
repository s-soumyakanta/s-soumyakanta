import type { MetadataRoute } from 'next';

// Generated once at build time (the site is a static export).
export const dynamic = 'force-static';
import { getPosts } from '@/lib/posts';

// Canonical host is www. GitHub Pages redirects the apex to it once the
// custom domain is set to www.s-soumyakanta.com.
// Update a page's date below when you change that page's content.
const BASE_URL = 'https://www.s-soumyakanta.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = (await getPosts()).filter((post) => !post.draft);

    return [
        {
            url: `${BASE_URL}/`,
            lastModified: new Date('2026-12-15T00:00:00+00:00'),
            changeFrequency: 'yearly',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/contact/`,
            lastModified: new Date('2026-12-15T00:00:00+00:00'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },{
            url: `${BASE_URL}/projects/`,
            lastModified: new Date('2026-12-15T00:00:00+00:00'),
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/blog/`,
            lastModified: posts[0] ? new Date(posts[0].updatedAt ?? posts[0].publishedAt) : undefined,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...posts.map((post) => ({
            url: `${BASE_URL}/blog/${post.slug}/`,
            lastModified: new Date(post.updatedAt ?? post.publishedAt),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
    ];
}
