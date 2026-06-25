import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://design2code.ai';
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/components`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/upload`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/dashboard`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/analytics`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/settings`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];
}
