import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/private/', '/fly-high'],
            },
            {
                userAgent: 'AdsBot-Google',
                allow: '/',
            },
            {
                userAgent: 'GPTBot',
                disallow: '/',
            },
        ],
        sitemap: 'https://www.s-soumyakanta.com/sitemap.xml',
    };
}
