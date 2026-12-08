/**
 * Lightweight block parser for journal post content.
 *
 * Supported syntax (one block per blank-line-separated chunk):
 *   ## Heading
 *   ### Subheading
 *   ![alt text](/images/journal/photo.jpg)       -> full-width image
 *   > line                                        -> verse / quote block (line breaks kept)
 *   ::: reflection                                -> soft callout box
 *   text...
 *   :::
 *   ::: link https://example.com | Source name    -> link card
 *   Card title
 *   :::
 *   ::: quote Source name                         -> prose quotation
 *   One paragraph per line.
 *   :::
 *   - item                                        -> bulleted list
 *   ---                                           -> divider
 *   anything else                                 -> paragraph
 *
 * Inline, inside paragraphs / verse / callouts:
 *   **bold**   *italic*   [label](https://url)
 */

export type InlineToken =
  | { type: "text"; value: string }
  | { type: "bold"; value: string }
  | { type: "italic"; value: string }
  | { type: "link"; value: string; href: string };

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; tokens: InlineToken[] }
  | { type: "image"; src: string; alt: string }
  | { type: "verse"; lines: InlineToken[][]; attribution?: string }
  | { type: "callout"; label?: string; tokens: InlineToken[] }
  | { type: "quote"; paragraphs: InlineToken[][]; attribution?: string }
  | { type: "linkCard"; title: string; href: string; source: string }
  | { type: "list"; items: InlineToken[][] }
  | { type: "divider" };

const INLINE_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_RE)) {
    const index = match.index ?? 0;
    if (index > last) {
      tokens.push({ type: "text", value: text.slice(last, index) });
    }
    const raw = match[0];
    if (raw.startsWith("**")) {
      tokens.push({ type: "bold", value: raw.slice(2, -2) });
    } else if (raw.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(raw);
      if (linkMatch) {
        tokens.push({ type: "link", value: linkMatch[1], href: linkMatch[2] });
      } else {
        tokens.push({ type: "text", value: raw });
      }
    } else {
      tokens.push({ type: "italic", value: raw.slice(1, -1) });
    }
    last = index + raw.length;
  }
  if (last < text.length) {
    tokens.push({ type: "text", value: text.slice(last) });
  }
  return tokens;
}

export function parseContent(content: string): Block[] {
  const chunks = content.trim().split(/\n\s*\n/);
  const blocks: Block[] = [];

  for (const rawChunk of chunks) {
    const chunk = rawChunk.trim();
    if (!chunk) continue;

    if (chunk === "---") {
      blocks.push({ type: "divider" });
      continue;
    }

    if (chunk.startsWith("### ")) {
      blocks.push({ type: "heading", level: 3, text: chunk.slice(4).trim() });
      continue;
    }

    if (chunk.startsWith("## ")) {
      blocks.push({ type: "heading", level: 2, text: chunk.slice(3).trim() });
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(chunk);
    if (image) {
      blocks.push({ type: "image", alt: image[1], src: image[2] });
      continue;
    }

    if (chunk.startsWith("::: link ")) {
      const lines = chunk.split("\n");
      const header = lines[0].slice("::: link ".length);
      const [href, source] = header.split("|").map((part) => part.trim());
      const title = lines
        .slice(1)
        .filter((line) => line.trim() !== ":::")
        .join(" ")
        .trim();
      blocks.push({
        type: "linkCard",
        title,
        href,
        source: source || hostnameOf(href),
      });
      continue;
    }

    if (chunk.startsWith("::: quote")) {
      const lines = chunk.split("\n");
      const attribution = lines[0].slice("::: quote".length).trim();
      const paragraphs = lines
        .slice(1)
        .filter((line) => line.trim() !== ":::" && line.trim() !== "")
        .map((line) => parseInline(line.trim()));
      blocks.push({
        type: "quote",
        paragraphs,
        attribution: attribution || undefined,
      });
      continue;
    }

    if (chunk.startsWith(":::")) {
      const lines = chunk.split("\n");
      const label = lines[0].slice(3).trim();
      const body = lines
        .slice(1)
        .filter((line) => line.trim() !== ":::")
        .join(" ")
        .trim();
      blocks.push({
        type: "callout",
        label: label || undefined,
        tokens: parseInline(body),
      });
      continue;
    }

    const listLines = chunk.split("\n");
    if (listLines.every((line) => /^[-*]\s+/.test(line.trim()))) {
      blocks.push({
        type: "list",
        items: listLines.map((line) =>
          parseInline(line.trim().replace(/^[-*]\s+/, "")),
        ),
      });
      continue;
    }

    if (chunk.startsWith(">")) {
      const rawLines = chunk
        .split("\n")
        .map((line) => line.replace(/^>\s?/, ""));
      let attribution: string | undefined;
      const lastLine = rawLines[rawLines.length - 1];
      if (lastLine?.startsWith("--")) {
        attribution = lastLine.replace(/^--\s?/, "").trim();
        rawLines.pop();
      }
      blocks.push({
        type: "verse",
        lines: rawLines.map((line) => parseInline(line)),
        attribution,
      });
      continue;
    }

    blocks.push({ type: "paragraph", tokens: parseInline(chunk.replace(/\n/g, " ")) });
  }

  return blocks;
}

function hostnameOf(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
