import ArticlesList from '@/components/features/articles/ArticlesList';
import { getAllArticles } from '@/lib/sanity/api';

// New articles show up within a minute
export const revalidate = 60;

export default async function ArticlesPage() {
  return <ArticlesList allArticles={await getAllArticles()} />;
}
