import { client, queries, urlFor } from './config'
import { SanityArticle } from '@/types'

// Transform Sanity article to match your existing Article interface
export function transformSanityArticle(sanityArticle: SanityArticle) {
  return {
    id: sanityArticle._id,
    title: sanityArticle.title,
    excerpt: sanityArticle.excerpt,
    content: sanityArticle.body, // Keep as Sanity blocks for rich content
    image: sanityArticle.mainImage ? urlFor(sanityArticle.mainImage).width(800).height(600).url() : null,
    date: new Date(sanityArticle.publishedAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    category: sanityArticle.category,
    author: sanityArticle.author,
    slug: sanityArticle.slug.current,
    featured: sanityArticle.featured || false,
    tags: sanityArticle.tags || [],
    estimatedReadingTime: sanityArticle.estimatedReadingTime || 5,
    seo: sanityArticle.seo,
    publishedAt: sanityArticle.publishedAt,
    _createdAt: sanityArticle._createdAt,
    _updatedAt: sanityArticle._updatedAt
  }
}

// List queries throw on failure so callers can tell a Sanity outage from "no articles"
// Get all articles
export async function getAllArticles() {
  const articles = await client.fetch(queries.getAllArticles)
  return articles.map(transformSanityArticle)
}

// Get article by slug
// Throws on failure: a Sanity outage must not turn a live article into a 404
export async function getArticleBySlug(slug: string) {
  const article = await client.fetch(queries.getArticleBySlug, { slug })
  return article ? transformSanityArticle(article) : null
}

// Get the article fields needed to build page metadata (Open Graph / Twitter cards)
export async function getArticleMetadata(slug: string) {
  return await client.fetch(queries.getArticleMetadata, { slug })
}

// Get related articles
export async function getRelatedArticles(category: string, currentId: string) {
  try {
    const articles = await client.fetch(queries.getRelatedArticles, { 
      category, 
      currentId 
    })
    return articles.map(transformSanityArticle)
  } catch (error) {
    return []
  }
}

// Get articles by category
export async function getArticlesByCategory(category: string) {
  const articles = await client.fetch(queries.getArticlesByCategory, { category })
  return articles.map(transformSanityArticle)
}

// Get featured articles
export async function getFeaturedArticles() {
  const articles = await client.fetch(queries.getFeaturedArticles)
  return articles.map(transformSanityArticle)
}

// Get raw Sanity article (for rich content rendering)
export async function getRawArticleBySlug(slug: string) {
  try {
    return await client.fetch(queries.getArticleBySlug, { slug })
  } catch (error) {
    return null
  }
}

// Search articles by query
export async function searchArticles(query: string) {
  const articles = await client.fetch(queries.searchArticles, { query: `*${query}*` } as any)
  return articles.map(transformSanityArticle)
}
