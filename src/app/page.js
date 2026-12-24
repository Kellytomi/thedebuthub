import {
  Layout,
  HeroSection,
  TopAlbumsSection,
  CoverStorySection,
  AudioPlayerSection,
  MusicPulseSection,
  TopTrackSection,
  WhoWeAreSection,
  SocialsSection
} from '@/components';
import TopArticlesSection from '@/components/sections/TopArticlesSection';
import { SectionReveal } from '@/components/ui';
import { getAllArticles } from '@/lib/sanity/api';

// New articles show up within a minute
export const revalidate = 60;

// Set here, not in the root layout, or every page inherits the homepage as its canonical
export const metadata = {
  alternates: { canonical: 'https://thedebuthub.com' },
};

export default async function Home() {
  const latestArticles = (await getAllArticles()).slice(0, 6);

  return (
    <Layout>
      <main className="min-h-screen">
        <HeroSection />
        <SectionReveal>
          <TopAlbumsSection />
        </SectionReveal>
        <SectionReveal>
          <TopArticlesSection articles={latestArticles} />
        </SectionReveal>
        <SectionReveal>
          <CoverStorySection />
        </SectionReveal>
        {/* <AudioPlayerSection /> */}
        <SectionReveal>
          <MusicPulseSection />
        </SectionReveal>
        <SectionReveal>
          <TopTrackSection />
        </SectionReveal>
        <SectionReveal>
          <WhoWeAreSection />
        </SectionReveal>
        <SectionReveal>
          <SocialsSection />
        </SectionReveal>
      </main>
    </Layout>
  );
}
