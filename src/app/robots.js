export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        // Article search loads from /api/articles
        allow: ['/', '/api/articles'],
        disallow: ['/api/', '/admin/', '/studio/'],
        crawlDelay: 1, // Be nice to servers
      },
      {
        userAgent: 'Googlebot',
        allow: ['/', '/api/articles'],
        disallow: ['/api/', '/admin/', '/studio/'],
        // No crawl delay for Google - they're efficient
      },
    ],
    sitemap: 'https://thedebuthub.com/sitemap.xml',
    host: 'https://thedebuthub.com',
  };
}
