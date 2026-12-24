import React from "react";
import { ArticleCard, Button, FlankDecoration } from "../ui";
interface ProcessedArticle {
  id: string;
  title: string;
  author: string;
  date: string;
  image: string | null;
  slug: string;
}

const TopArticlesSection = ({ articles }: { articles: ProcessedArticle[] }) => {
  // If there are no articles, don't show the section at all
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden py-10 flex flex-col gap-10 w-full bg-[#040507]">
      <FlankDecoration />
      <div className="relative flex flex-col z-20">
        <h2
          className="mb-8 flex flex-col text-lg text-center"
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "24px",
          }}
        >
          <span className="text-[#646464]">What&apos;s been going on?</span>
          <span className="text-white">Latest articles for you</span>
        </h2>

        {/* Articles Container */}
        <div className="w-full">
          {/* Desktop: Grid Layout */}
          <div className={`${articles.length === 1 ? "grid grid-cols-[330px] sm:grid-cols-[370px]" : "grid grid-cols-[330px] sm:grid-cols-[370px] lg:grid-cols-[370px_370px] xl:grid-cols-[370px_370px_370px]"} gap-[33px] justify-center`}>
            {articles.map((article, index) => (
              <div
                key={article.id}
                className="w-full max-w-[370px]"
              >
                <ArticleCard
                  article={{
                    id: article.id,
                    slug: article.slug,
                    title: article.title,
                    author: article.author,
                    date: article.date,
                    image: article.image,
                  }}
                  index={index}
                />
              </div>
            ))}
          </div>
          
          {/* View All Button - positioned right after the grid */}
          <div className="flex justify-center mt-8">
            <Button href="/articles">View All</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopArticlesSection;
