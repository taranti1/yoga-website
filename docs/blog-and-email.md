# Blog posts & branded emails

## Adding a post

Posts live in `src/data/journal.ts`. Copy an existing entry and edit it.

```ts
{
  slug: "25-days-day-2-something",   // becomes /journal/25-days-day-2-something
  title: "Title of the post",
  series: "25 Days of Christmas",    // optional — groups it on the blog index
  seriesDay: 2,                      // optional — shows a "Day 2" badge
  excerpt: "One or two sentences used on cards and as the email preview line.",
  content: `...`,                    // see syntax below
  signoff: "With love & light,\nCynthia",
  date: "December 2, 2026",
  category: "Seasonal",
  image: "/images/journal/photo.jpg", // card + hero image
  readTime: "3 min read",
}
```

Series are declared in the `series` object at the top of the same file.

## Drafts: writing something before it goes public

Add `draft: true` to a post, or to a series, to keep it off the public site.

- A **draft post** is hidden from the blog index and from "Continue Reading",
  and is marked `noindex` so search engines skip it. Its own URL still works,
  so you can preview it and send the email version — only people you give the
  link to can reach it.
- A **draft series** hides the whole section on the blog index, and every post
  in it, no matter what the individual posts say.

To publish, delete the `draft: true` line and push the site.

### Going live with 25 Days of Christmas

On December 1, open `src/data/journal.ts` and delete these two lines:

1. `draft: true,` inside `"25 Days of Christmas"` in the `series` object — this
   makes the section appear on the blog.
2. `draft: true,` on the `25-days-oh-christmas-tree` post — this makes the post
   itself appear in that section.

Each new post you add in December needs its own `draft: true` only if you want
to write it ahead of time; otherwise just leave it off and it's live when you
push.

## Content syntax

Blocks are separated by a blank line. Both the website and the email are built
from the same text, so you only write it once.

| You write | You get |
| --- | --- |
| `## Heading` | Section heading |
| `### Small heading` | Bold sub-heading |
| `![Caption text](/images/journal/photo.jpg)` | Full-width photo with caption |
| Lines starting with `> ` | Poem / quote block (line breaks kept) |
| `> -- Mary Oliver` as the last line of a quote | Attribution under the quote |
| `---` | Decorative divider |
| `::: Reflection` … `:::` | Soft boxed note with "Reflection" label |
| `::: link https://url \| source.com` → title line → `:::` | Recipe / article link card |
| `**bold**`, `*italic*`, `[text](https://url)` | Inline formatting |

## Photos

Put them in `public/images/journal/`. Use JPG (not HEIC or WebP — some email
clients won't show WebP). Around 1400px wide and under ~500KB is a good target.

## Sending the post as an email

Publish the post first (see **Drafts** above). The email links back to the post
on the website, so it should be live before you send.

1. Go to `/studio/email` on the site (not linked anywhere, and hidden from
   search engines) and pick the post.
2. Set **Live site address** to the public domain — e.g.
   `https://your-domain.com`. The photos in the email are loaded from the live
   site, so this cannot be `localhost`.
3. Click **Copy for Gmail**, open a new Gmail compose window, and paste
   (Cmd+V). The branding, fonts, colors, photo, poem block and buttons come
   across intact.
4. Use the suggested subject line shown on the page, or your own.
5. Put your recipients in **Bcc** so nobody sees the whole list.
6. Send yourself a test first and check it on your phone.

**Download .html** saves the same email as a file — useful if you ever move to
Mailchimp, Flodesk, or another newsletter tool, which can import raw HTML.

### Notes on how it looks in email

- Headings fall back to Georgia and body text to Helvetica/Arial, because Gmail
  and Outlook won't load the website's custom fonts. Everything else — colors,
  spacing, layout — matches the site.
- Most email apps hide images until the reader clicks "display images". The
  email reads fine without them.
- The layout is a 600px table, so it holds together on phones and in Outlook.
