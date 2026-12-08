import { parseContent, type Block, type InlineToken } from "@/lib/postContent";
import type { JournalPost } from "@/data/journal";

/**
 * Renders a journal post as email-safe HTML: tables, inline styles,
 * web-safe font stacks and absolute image URLs. Designed to survive
 * Gmail / Apple Mail / Outlook, and to be pasted straight into a
 * personal Gmail compose window.
 */

const BRAND = {
  cream: "#F5F0E8",
  warmWhite: "#FDFBF7",
  sand: "#E8DFD0",
  clay: "#C4A882",
  sage: "#8A9A7B",
  link: "#4F6246",
  deepForest: "#2C3E2D",
  charcoal: "#3A3A3A",
};

const HEADING_FONT =
  "'Cormorant Garamond', Garamond, Georgia, 'Times New Roman', serif";
const BODY_FONT =
  "'Outfit', 'Helvetica Neue', Helvetica, Arial, sans-serif";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absolute(url: string, origin: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${origin.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`;
}

function inlineHtml(tokens: InlineToken[], origin: string): string {
  return tokens
    .map((token) => {
      switch (token.type) {
        case "bold":
          return `<strong style="font-weight:600;color:${BRAND.deepForest};">${escapeHtml(token.value)}</strong>`;
        case "italic":
          return `<em>${escapeHtml(token.value)}</em>`;
        case "link":
          return `<a href="${escapeHtml(absolute(token.href, origin))}" style="color:${BRAND.link};text-decoration:underline;">${escapeHtml(token.value)}</a>`;
        default:
          return escapeHtml(token.value);
      }
    })
    .join("");
}

function row(inner: string): string {
  return `<tr><td style="padding:0 32px;">${inner}</td></tr>`;
}

function blockHtml(block: Block, origin: string): string {
  switch (block.type) {
    case "heading":
      return block.level === 2
        ? row(
            `<h2 style="margin:36px 0 14px;font-family:${HEADING_FONT};font-size:26px;line-height:1.3;font-weight:400;color:${BRAND.deepForest};">${escapeHtml(block.text)}</h2>`,
          )
        : row(
            `<h3 style="margin:26px 0 8px;font-family:${BODY_FONT};font-size:15px;font-weight:600;letter-spacing:0.02em;color:${BRAND.deepForest};">${escapeHtml(block.text)}</h3>`,
          );

    case "paragraph":
      return row(
        `<p style="margin:0 0 18px;font-family:${BODY_FONT};font-size:16px;line-height:1.75;color:${BRAND.charcoal};">${inlineHtml(block.tokens, origin)}</p>`,
      );

    case "image":
      return `<tr><td style="padding:14px 32px 22px;">
        <img src="${escapeHtml(absolute(block.src, origin))}" alt="${escapeHtml(block.alt)}" width="536" style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:10px;" />
      </td></tr>`;

    case "verse": {
      const lines = block.lines
        .map(
          (line) =>
            `<div style="margin:0;">${line.length === 0 ? "&nbsp;" : inlineHtml(line, origin)}</div>`,
        )
        .join("");
      const attribution = block.attribution
        ? `<div style="margin-top:14px;font-family:${BODY_FONT};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.clay};">${escapeHtml(block.attribution)}</div>`
        : "";
      return `<tr><td style="padding:10px 32px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
          <tr>
            <td width="3" style="background-color:${BRAND.clay};width:3px;line-height:1px;font-size:1px;">&nbsp;</td>
            <td style="padding-left:20px;font-family:${HEADING_FONT};font-size:20px;line-height:1.85;font-style:italic;color:${BRAND.deepForest};">${lines}${attribution}</td>
          </tr>
        </table>
      </td></tr>`;
    }

    case "callout":
      return `<tr><td style="padding:12px 32px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate;background-color:${BRAND.cream};border:1px solid ${BRAND.sand};border-radius:12px;">
          <tr><td style="padding:22px 24px;">
            ${
              block.label
                ? `<div style="margin:0 0 10px;font-family:${BODY_FONT};font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.clay};">${escapeHtml(block.label)}</div>`
                : ""
            }
            <div style="font-family:${BODY_FONT};font-size:15px;line-height:1.7;color:${BRAND.charcoal};">${inlineHtml(block.tokens, origin)}</div>
          </td></tr>
        </table>
      </td></tr>`;

    case "quote": {
      const paragraphs = block.paragraphs
        .map(
          (paragraph, i) =>
            `<p style="margin:${i === 0 ? "0" : "14px"} 0 0;font-family:${BODY_FONT};font-size:15px;line-height:1.75;color:#5a5a5a;">${inlineHtml(paragraph, origin)}</p>`,
        )
        .join("");
      const attribution = block.attribution
        ? `<p style="margin:14px 0 0;font-family:${BODY_FONT};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.clay};">${escapeHtml(block.attribution)}</p>`
        : "";
      return `<tr><td style="padding:6px 32px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
          <tr>
            <td width="3" style="background-color:${BRAND.sand};width:3px;line-height:1px;font-size:1px;">&nbsp;</td>
            <td style="padding-left:20px;">${paragraphs}${attribution}</td>
          </tr>
        </table>
      </td></tr>`;
    }

    case "linkCard":
      return `<tr><td style="padding:6px 32px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate;background-color:${BRAND.cream};border:1px solid ${BRAND.sand};border-radius:12px;">
          <tr><td style="padding:20px 24px;">
            <a href="${escapeHtml(block.href)}" style="font-family:${HEADING_FONT};font-size:21px;color:${BRAND.link};text-decoration:none;">${escapeHtml(block.title)} &rarr;</a>
            <div style="margin-top:4px;font-family:${BODY_FONT};font-size:12px;color:#8a8a8a;">${escapeHtml(block.source)}</div>
          </td></tr>
        </table>
      </td></tr>`;

    case "list": {
      const items = block.items
        .map(
          (item) =>
            `<tr>
              <td width="14" valign="top" style="padding:0 0 7px;font-family:${BODY_FONT};font-size:16px;line-height:1.7;color:${BRAND.clay};">&bull;</td>
              <td valign="top" style="padding:0 0 7px;font-family:${BODY_FONT};font-size:15px;line-height:1.7;color:${BRAND.charcoal};">${inlineHtml(item, origin)}</td>
            </tr>`,
        )
        .join("");
      return `<tr><td style="padding:0 32px 18px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">${items}</table>
      </td></tr>`;
    }

    case "divider":
      return `<tr><td style="padding:14px 32px 28px;" align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="60" style="border-bottom:1px solid ${BRAND.sand};font-size:1px;line-height:1px;">&nbsp;</td>
          <td style="padding:0 10px;color:${BRAND.clay};font-size:14px;line-height:1;">&bull;</td>
          <td width="60" style="border-bottom:1px solid ${BRAND.sand};font-size:1px;line-height:1px;">&nbsp;</td>
        </tr></table>
      </td></tr>`;
  }
}

export interface EmailOptions {
  /** Absolute origin of the live site, e.g. https://cynthiatarantino.com */
  origin: string;
  instagram?: string;
}

export function renderPostEmail(
  post: JournalPost,
  { origin, instagram = "https://www.instagram.com/cynthia.a.tarantino/" }: EmailOptions,
): string {
  const postUrl = `${origin.replace(/\/$/, "")}/journal/${post.slug}`;
  const eyebrow = post.series
    ? `${post.series}${post.seriesDay ? ` &middot; Day ${post.seriesDay}` : ""}`
    : post.category;

  const body = parseContent(post.content)
    .map((block) => blockHtml(block, origin))
    .join("\n");

  const signoff = post.signoff
    ? row(
        post.signoff
          .split("\n")
          .map((line, i, all) =>
            i === all.length - 1
              ? `<p style="margin:0 0 4px;font-family:${HEADING_FONT};font-size:24px;color:${BRAND.deepForest};">${escapeHtml(line)}</p>`
              : `<p style="margin:0 0 6px;font-family:${BODY_FONT};font-size:16px;line-height:1.7;color:${BRAND.charcoal};">${escapeHtml(line)}</p>`,
          )
          .join(""),
      )
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(post.title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${BRAND.cream};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(post.excerpt)}</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:${BRAND.cream};">
<tr><td align="center" style="padding:28px 12px;">

<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:600px;max-width:600px;background-color:${BRAND.warmWhite};border-radius:14px;overflow:hidden;">

  <!-- Header -->
  <tr><td align="center" style="padding:34px 32px 26px;background-color:${BRAND.deepForest};">
    <a href="${escapeHtml(origin)}" style="font-family:${HEADING_FONT};font-size:27px;letter-spacing:0.02em;color:${BRAND.warmWhite};text-decoration:none;">Cynthia Tarantino</a>
    <div style="margin-top:7px;font-family:${BODY_FONT};font-size:10px;letter-spacing:0.26em;text-transform:uppercase;color:${BRAND.clay};">Yoga &middot; Reiki &middot; New Jersey</div>
  </td></tr>

  <!-- Title -->
  <tr><td style="padding:34px 32px 6px;">
    <div style="font-family:${BODY_FONT};font-size:11px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:${BRAND.clay};">${eyebrow}</div>
    <h1 style="margin:12px 0 10px;font-family:${HEADING_FONT};font-size:34px;line-height:1.2;font-weight:400;color:${BRAND.deepForest};">${escapeHtml(post.title)}</h1>
    <div style="font-family:${BODY_FONT};font-size:12px;color:#8a8a8a;">${escapeHtml(post.date)}</div>
  </td></tr>

  <tr><td style="padding:22px 32px 6px;"><div style="border-bottom:1px solid ${BRAND.sand};font-size:1px;line-height:1px;">&nbsp;</div></td></tr>

${body}

${signoff}

  <!-- Read on site -->
  <tr><td align="center" style="padding:30px 32px 34px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="background-color:${BRAND.link};border-radius:999px;">
        <a href="${escapeHtml(postUrl)}" style="display:inline-block;padding:13px 30px;font-family:${BODY_FONT};font-size:12px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.warmWhite};text-decoration:none;">Read on the website</a>
      </td>
    </tr></table>
  </td></tr>

  <!-- Footer -->
  <tr><td align="center" style="padding:26px 32px 30px;background-color:${BRAND.cream};border-top:1px solid ${BRAND.sand};">
    <div style="font-family:${BODY_FONT};font-size:13px;line-height:1.9;color:#6f6f6f;">
      <a href="${escapeHtml(origin)}" style="color:${BRAND.link};text-decoration:none;">Website</a>
      &nbsp;&middot;&nbsp;
      <a href="${escapeHtml(origin.replace(/\/$/, ""))}/services" style="color:${BRAND.link};text-decoration:none;">Classes &amp; Sessions</a>
      &nbsp;&middot;&nbsp;
      <a href="${escapeHtml(instagram)}" style="color:${BRAND.link};text-decoration:none;">Instagram</a>
    </div>
    <div style="margin-top:12px;font-family:${BODY_FONT};font-size:11px;line-height:1.7;color:#9a9a9a;">
      Guiding you home to yourself through yoga and reiki healing.<br />
      You are receiving this because you asked to hear from Cynthia.
    </div>
  </td></tr>

</table>

</td></tr>
</table>
</body>
</html>`;
}

/** Plain-text fallback, handy for the Gmail "plain text mode" or a preview. */
export function renderPostPlainText(post: JournalPost, origin: string): string {
  const lines: string[] = [post.title, post.date, ""];
  for (const block of parseContent(post.content)) {
    switch (block.type) {
      case "heading":
        lines.push(block.text.toUpperCase(), "");
        break;
      case "paragraph":
        lines.push(plainInline(block.tokens), "");
        break;
      case "verse":
        lines.push(...block.lines.map((line) => plainInline(line)));
        if (block.attribution) lines.push(`-- ${block.attribution}`);
        lines.push("");
        break;
      case "callout":
        lines.push(
          `${block.label ? `${block.label}: ` : ""}${plainInline(block.tokens)}`,
          "",
        );
        break;
      case "list":
        lines.push(...block.items.map((item) => `• ${plainInline(item)}`), "");
        break;
      case "quote":
        lines.push(...block.paragraphs.map((p) => plainInline(p)));
        if (block.attribution) lines.push(`-- ${block.attribution}`);
        lines.push("");
        break;
      case "linkCard":
        lines.push(`${block.title} — ${block.href}`, "");
        break;
      case "image":
        break;
      case "divider":
        lines.push("* * *", "");
        break;
    }
  }
  if (post.signoff) lines.push(post.signoff, "");
  lines.push(`Read it on the website: ${origin.replace(/\/$/, "")}/journal/${post.slug}`);
  return lines.join("\n");
}

function plainInline(tokens: InlineToken[]): string {
  return tokens
    .map((token) =>
      token.type === "link" ? `${token.value} (${token.href})` : token.value,
    )
    .join("");
}
