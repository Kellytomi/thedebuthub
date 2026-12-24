"use client";

import Image from "next/image";
import { Layout } from "@/components/layout";
import Link from "next/link";
import {
  FlankDecoration,
  IntroTitle,
  Button,
  ArticleCard,
} from "@/components/ui";
import { motion } from "framer-motion";
import SanityContent from "./SanityContent";

// Data arrives as props from the server page, so the full story is in the HTML crawlers receive.
export default function ArticleView({ article, relatedArticles }) {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: [0.16, 0.77, 0.47, 0.97],
      },
    }),
  };

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, when: "beforeChildren" },
    },
  };

  return (
    <Layout>
      <article className="max-w-[1350px] mx-auto px-4 md:px-16 pt-20">
        <motion.header
          className="max-w-4xl mx-auto flex flex-col items-center gap-6 mb-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
        >
          <motion.h1
            className="text-white font-bold text-center text-[32px] md:text-[48px] leading-tight tracking-[-1px]"
            variants={fadeUp}
          >
            {article.title}
          </motion.h1>

          <motion.div
            className="flex items-center text-white/70 text-[14px]"
            variants={fadeUp}
            custom={1}
          >
            <span>{article.author}</span>
            <span className="mx-2">•</span>
            <span>{article.date}</span>
          </motion.div>
        </motion.header>

        {/* Featured Image */}
        {article.image && (
          <motion.div
            className="relative w-full rounded-[20px] overflow-hidden mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
          >
            <Image
              src={article.image}
              alt={article.title}
              width={1200}
              height={800}
              className="w-full h-auto rounded-[20px]"
              priority
            />
          </motion.div>
        )}
      </article>

      {/* Article Content Section */}
      <section className="bg-[#040507] py-10">
        <motion.div
          className="max-w-[1350px] mx-auto px-4 md:px-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerStagger}
        >
          {article.content?.length > 0 ? (
            <motion.div variants={fadeUp}>
              <SanityContent content={article.content} />
            </motion.div>
          ) : article?.excerpt ? (
            <motion.div
              className="text-white text-center text-[16px] md:text-[18px] max-w-4xl mx-auto leading-relaxed"
              variants={fadeUp}
            >
              <p className="mb-6">{article.excerpt}</p>
              <div className="text-white/70 text-sm text-center">
                Full article content is loading or not available from CMS...
              </div>
            </motion.div>
          ) : (
            <motion.div
              className="text-white text-center text-[16px] md:text-[18px] max-w-4xl mx-auto"
              variants={fadeUp}
            >
              <div className="animate-pulse">
                <div className="h-4 bg-[#171717] rounded mb-4 w-full"></div>
                <div className="h-4 bg-[#171717] rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-[#171717] rounded mb-4 w-5/6"></div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Related Articles */}
      <section className="relative py-10 flex flex-col w-full bg-[#040507]">
        <FlankDecoration />
        <div className="relative flex flex-col px-4 md:px-16 z-20">
          <IntroTitle
            line1="What’s been going on?"
            line2="Similar articles for you"
          />
          <motion.div
            className="w-full pb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerStagger}
          >
            {relatedArticles.length > 0 ? (
              <>
                {/* Mobile/Tablet */}
                <div className="xl:hidden w-full flex flex-col items-center gap-6">
                  {relatedArticles.slice(0, 3).map((relatedArticle, index) => (
                    <motion.div
                      key={relatedArticle.id || index}
                      className="w-full max-w-[370px] block"
                      variants={fadeUp}
                      custom={index}
                    >
                      <ArticleCard article={relatedArticle} index={index} />
                    </motion.div>
                  ))}
                </div>

                {/* Desktop */}
                <div className="hidden xl:grid md:grid-cols-[370px_370px_370px] md:gap-6 justify-center">
                  {relatedArticles.slice(0, 3).map((relatedArticle, index) => (
                    <motion.div
                      key={relatedArticle.id || index}
                      className="w-full max-w-[370px] block"
                      variants={fadeUp}
                      custom={index}
                    >
                      <ArticleCard article={relatedArticle} index={index} />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="col-span-full flex items-center justify-center min-h-[300px] w-full">
                <div className="text-center max-w-md mx-auto px-4">
                  <div className="mb-4">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <h3 className="text-white text-xl font-medium mb-2">No Similar Articles Found</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    We couldn&apos;t find any related articles at the moment. Check back later or explore more articles.
                  </p>
                  <Link 
                    href="/articles" 
                    className="inline-flex items-center px-4 py-2 bg-[#006DFF] text-white text-sm font-medium rounded-lg hover:bg-[#0056cc] transition-colors duration-300"
                  >
                    Browse All Articles
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {relatedArticles.length > 0 && (
          <motion.div
            className="relative flex justify-center z-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={3}
          >
            <Button href="/articles">View All</Button>
          </motion.div>
        )}
      </section>
    </Layout>
  );
}
