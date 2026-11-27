import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import LotusIcon from "@/components/decorative/LotusIcon";
import { publishedPosts, series, type JournalPost } from "@/data/journal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Reflections on yoga, reiki, breathwork, and mindful living from Cynthia Tarantino. Practical guidance for your practice on and off the mat.",
};



function SeriesCard({ post }: { post: JournalPost }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group block">
      <article className="bg-warm-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full">
        <div className="relative h-40 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {post.seriesDay && (
            <span className="absolute top-3 left-3 bg-deep-forest/85 text-warm-white font-body text-[0.65rem] font-semibold tracking-[0.12em] uppercase px-3 py-1 rounded-full">
              Day {post.seriesDay}
            </span>
          )}
        </div>
        <div className="p-5">
          <p className="font-body text-xs text-charcoal/50 mb-1">{post.date}</p>
          <h3 className="font-heading text-xl text-deep-forest group-hover:text-sage transition-colors duration-300">
            {post.title}
          </h3>
        </div>
      </article>
    </Link>
  );
}

export default function JournalPage() {
  const live = publishedPosts();
  const standalone = live.filter((post) => !post.series);
  const visibleSeries = Object.keys(series).filter(
    (name) => !series[name].draft,
  );

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Reflections, guidance, and inspiration for your practice"
        backgroundImage="/images/reiki/training/training-1.jpg"
      />

      {visibleSeries.map((name) => {
        const entries = live
          .filter((post) => post.series === name)
          .sort((a, b) => (a.seriesDay ?? 0) - (b.seriesDay ?? 0));
        if (entries.length === 0) return null;

        return (
          <SectionWrapper key={name} background="cream">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <LotusIcon size={28} className="text-clay mx-auto mb-5" />
              <h2 className="font-heading text-3xl md:text-4xl text-deep-forest font-light mb-4">
                {name}
              </h2>
              <p className="font-body text-charcoal/70 leading-relaxed">
                {series[name].description}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {entries.map((post) => (
                <SeriesCard key={post.slug} post={post} />
              ))}
            </div>
          </SectionWrapper>
        );
      })}

      <SectionWrapper background="warm-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {standalone.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group block"
            >
              <article className="bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute top-4 left-4 bg-warm-white/90 text-deep-forest font-body text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-charcoal/50 font-body text-xs mb-3">
                    <span>{post.date}</span>
                    <span>&middot;</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-heading text-2xl text-deep-forest mb-3 group-hover:text-sage transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="font-body text-sm text-charcoal/70 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center font-body text-sm font-semibold text-sage tracking-wide uppercase mt-4">
                    Read More
                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
