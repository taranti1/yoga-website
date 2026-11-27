import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { posts, isDraft } from "@/data/journal";

export default function EmailStudioIndex() {
  const ordered = [...posts].sort((a, b) => {
    if (a.series && b.series && a.series === b.series) {
      return (a.seriesDay ?? 0) - (b.seriesDay ?? 0);
    }
    return a.series ? -1 : b.series ? 1 : 0;
  });

  return (
    <SectionWrapper background="warm-white">
      <div className="max-w-2xl mx-auto pt-10">
        <p className="font-body text-xs font-semibold tracking-[0.16em] uppercase text-clay mb-3">
          Studio
        </p>
        <h1 className="font-heading text-4xl text-deep-forest font-light mb-4">
          Email a post
        </h1>
        <p className="font-body text-charcoal/70 leading-relaxed mb-10">
          Pick a post to get a branded, email-ready version you can paste
          straight into Gmail. This page is not linked from the site and is
          hidden from search engines.
        </p>
        <ul className="divide-y divide-sand border-y border-sand">
          {ordered.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/studio/email/${post.slug}`}
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block font-heading text-xl text-deep-forest group-hover:text-sage transition-colors duration-300">
                    {post.title}
                    {isDraft(post) && (
                      <span className="align-middle ml-3 bg-sand text-charcoal/70 font-body text-[0.6rem] font-semibold tracking-[0.12em] uppercase px-2 py-1 rounded-full">
                        Draft
                      </span>
                    )}
                  </span>
                  <span className="block font-body text-xs text-charcoal/50 mt-1">
                    {post.series
                      ? `${post.series}${post.seriesDay ? ` · Day ${post.seriesDay}` : ""}`
                      : post.category}{" "}
                    · {post.date}
                  </span>
                </span>
                <span className="font-body text-sage transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
