// The articles page is a client component, so its metadata lives here
export const metadata = {
  title: 'Articles - The Debut Hub',
  description: 'Explore trending articles about artists you love',
  alternates: { canonical: 'https://thedebuthub.com/articles' },
};

export default function ArticlesLayout({ children }) {
  return children;
}
