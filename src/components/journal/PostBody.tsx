import Image from "next/image";
import { parseContent, type Block, type InlineToken } from "@/lib/postContent";
import { journalImageSizes } from "@/data/journalImages";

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
              className="text-link font-medium underline underline-offset-[3px] decoration-link/50 decoration-[1.5px] hover:text-link-hover hover:decoration-link-hover transition-colors duration-300"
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

    case "image": {
      // Photos keep their own proportions: portrait shots are not cropped to
      // a landscape box. Falls back to 4:3 if the size is not in the manifest.
      const size = journalImageSizes[block.src] ?? { width: 1200, height: 900 };
      return (
        <figure className="my-10">
          <Image
            src={block.src}
            alt={block.alt}
            width={size.width}
            height={size.height}
            className="mx-auto block h-auto w-auto max-w-full max-h-[80vh] rounded-2xl shadow-sm"
            sizes="(max-width: 768px) 100vw, 672px"
          />
          {block.alt && (
            <figcaption className="font-body text-xs text-charcoal/50 text-center mt-3">
              {block.alt}
            </figcaption>
          )}
        </figure>
      );
    }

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
          className="group my-8 flex items-center justify-between gap-4 bg-cream border border-clay/40 rounded-xl px-6 py-5 hover:border-link hover:bg-sand/60 transition-colors duration-300"
        >
          <span>
            <span className="block font-heading text-xl text-link group-hover:text-link-hover transition-colors duration-300">
              {block.title}
            </span>
            <span className="block font-body text-xs text-charcoal/60 mt-1">
              {block.source}
            </span>
          </span>
          <span className="font-body text-link transition-transform duration-300 group-hover:translate-x-1">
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
