import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/utils';
import { posts } from '@/content/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/about-us'), changeFrequency: 'yearly', priority: 0.8 },
    {
      url: absoluteUrl('/how-it-works'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    { url: absoluteUrl('/services'), changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/pricing'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/faq'), changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/book'), changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/blogs'), changeFrequency: 'weekly', priority: 0.6 },
    {
      url: absoluteUrl('/free-resources'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact-us'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/privacy-policies'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: absoluteUrl('/terms-and-conditions'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];

  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blogs/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  return [...pages, ...articles];
}
