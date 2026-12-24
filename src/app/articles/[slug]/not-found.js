import Link from 'next/link'
import { Layout } from '@/components/layout'

export default function ArticleNotFound() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 text-center">
        <h1 className="text-white text-4xl font-bold mb-4">Article Not Found</h1>
        <p className="text-white/70 mb-8">The article you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/articles"
          className="inline-block bg-[#006DFF] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#0056cc] transition-colors duration-300"
        >
          Back to Articles
        </Link>
      </div>
    </Layout>
  )
}
