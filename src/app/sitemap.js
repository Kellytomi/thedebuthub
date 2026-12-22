import { getAllArticles } from '@/lib/sanity/api';

// Rebuild hourly so newly published articles appear without a redeploy
export const revalidate = 3600;

export default async function sitemap() {
  const baseUrl = 'https://thedebuthub.com';
  const now = new Date();
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];

  // Not caught on purpose: a failed refresh keeps serving the last good sitemap
  const articles = await getAllArticles();
  const articlePages = articles
    .filter(article => article.slug) // Only articles with valid slugs
    .map(article => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article._updatedAt || now),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  return [...staticPages, ...articlePages];
}
