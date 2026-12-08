import Image from "next/image";
import { parseContent, type Block, type InlineToken } from "@/lib/postContent";

function Inline({ tokens }: { tokens: InlineToken[] }) {
  return (
    <>
      {tokens.map((token, i) => {
        if (token.type === "bold") {
          return (
            <strong key={i} className="font-semibold text-deep-forest">
              {token.value}
            </strong>
          );
        }
        if (token.type === "italic") {
          return <em key={i}>{token.value}</em>;
        }
        if (token.type === "link") {
          return (
            <a
              key={i}
              href={token.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage underline underline-offset-4 decoration-sage/40 hover:text-deep-forest hover:decoration-deep-forest/40 transition-colors duration-300"
            >
              {token.value}
            </a>
          );
        }
        return <span key={i}>{token.value}</span>;
      })}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="font-heading text-3xl text-deep-forest font-light mt-12 mb-5">
          {block.text}
        </h2>
      ) : (
        <h3 className="font-body text-base font-semibold tracking-wide text-deep-forest mt-8 mb-2">
          {block.text}
        </h3>
      );

    case "image":
      return (
        <figure className="my-10 -mx-6 md:mx-0">
          <div className="relative aspect-[4/3] md:rounded-2xl overflow-hidden shadow-sm">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
          {block.alt && (
            <figcaption className="font-body text-xs text-charcoal/50 text-center mt-3 px-6 md:px-0">
              {block.alt}
            </figcaption>
          )}
        </figure>
      );

    case "verse":
      return (
        <blockquote className="my-10 border-l-2 border-clay/50 pl-6">
          <p className="font-heading text-xl md:text-2xl text-deep-forest font-light leading-[1.9] italic">
            {block.lines.map((line, i) => (
              <span key={i}>
                {line.length === 0 ? " " : <Inline tokens={line} />}
                <br />
              </span>
            ))}
          </p>
          {block.attribution && (
            <cite className="block font-body text-xs tracking-[0.12em] uppercase text-clay not-italic mt-4">
              {block.attribution}
            </cite>
          )}
        </blockquote>
      );

    case "callout":
      return (
        <aside className="my-10 bg-cream border border-sand rounded-2xl p-6 md:p-8">
          {block.label && (
            <p className="font-body text-xs font-semibold tracking-[0.14em] uppercase text-clay mb-3">
              {block.label}
            </p>
          )}
          <p className="font-body text-charcoal/80 leading-relaxed">
            <Inline tokens={block.tokens} />
          </p>
        </aside>
      );

    case "quote":
      return (
        <blockquote className="my-8 border-l-2 border-sand pl-6">
          {block.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="font-body text-[0.95rem] text-charcoal/65 leading-[1.8] mb-3 last:mb-0"
            >
              <Inline tokens={paragraph} />
            </p>
          ))}
          {block.attribution && (
            <cite className="block font-body text-xs tracking-[0.12em] uppercase text-clay not-italic mt-4">
              {block.attribution}
            </cite>
          )}
        </blockquote>
      );

    case "linkCard":
      return (
        <a
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group my-8 flex items-center justify-between gap-4 bg-warm-white border border-sand rounded-xl px-6 py-5 hover:border-sage transition-colors duration-300"
        >
          <span>
            <span className="block font-heading text-xl text-deep-forest group-hover:text-sage transition-colors duration-300">
              {block.title}
            </span>
            <span className="block font-body text-xs text-charcoal/50 mt-1">
              {block.source}
            </span>
          </span>
          <span className="font-body text-sage transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      );

    case "list":
      return (
        <ul className="my-6 space-y-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="font-body text-charcoal/80 leading-relaxed pl-5 relative"
            >
              <span
                className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-clay"
                aria-hidden="true"
              />
              <Inline tokens={item} />
            </li>
          ))}
        </ul>
      );

    case "divider":
      return (
        <div className="my-12 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-sand" />
          <span className="h-1.5 w-1.5 rounded-full bg-clay" />
          <span className="h-px w-16 bg-sand" />
        </div>
      );

    case "paragraph":
      return (
        <p className="font-body text-charcoal/80 leading-[1.85] mb-5">
          <Inline tokens={block.tokens} />
        </p>
      );
  }
}

export default function PostBody({ content }: { content: string }) {
  const blocks = parseContent(content);
  return (
    <article>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </article>
  );
}
