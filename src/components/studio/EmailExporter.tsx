"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { isDraft, type JournalPost } from "@/data/journal";
import { renderPostEmail, renderPostPlainText } from "@/lib/emailTemplate";

const ORIGIN_KEY = "studio.email.origin";

export default function EmailExporter({ post }: { post: JournalPost }) {
  const [status, setStatus] = useState<string | null>(null);

  // Read on the client only: the saved origin, falling back to this host.
  const storedOrigin = useSyncExternalStore(
    () => () => {},
    () => window.localStorage.getItem(ORIGIN_KEY) || window.location.origin,
    () => "",
  );
  const [edited, setEdited] = useState<string | null>(null);
  const origin = edited ?? storedOrigin;

  function updateOrigin(value: string) {
    setEdited(value);
    window.localStorage.setItem(ORIGIN_KEY, value);
  }

  const html = useMemo(
    () => (origin ? renderPostEmail(post, { origin }) : ""),
    [post, origin],
  );
  const text = useMemo(
    () => (origin ? renderPostPlainText(post, origin) : ""),
    [post, origin],
  );

  const isLocal = /localhost|127\.0\.0\.1/.test(origin);

  /** Fallback for browsers that refuse the async clipboard API. */
  function copyRichLegacy(): boolean {
    const holder = document.createElement("div");
    holder.contentEditable = "true";
    holder.innerHTML = html;
    holder.setAttribute(
      "style",
      "position:fixed;left:-10000px;top:0;opacity:0;white-space:normal;",
    );
    document.body.appendChild(holder);
    const range = document.createRange();
    range.selectNodeContents(holder);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    selection?.removeAllRanges();
    holder.remove();
    return ok;
  }

  async function copyRich() {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        }),
      ]);
      setStatus("Copied — paste into a Gmail compose window.");
      return;
    } catch {
      // fall through to the legacy path below
    }
    setStatus(
      copyRichLegacy()
        ? "Copied — paste into a Gmail compose window."
        : "Copy failed. Use Download .html and open that file, then copy from it.",
    );
  }

  async function copySource() {
    await navigator.clipboard.writeText(html);
    setStatus("HTML source copied.");
  }

  function download() {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${post.slug}.html`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus(`Saved ${post.slug}.html`);
  }

  return (
    <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-20 py-14">
      <Link
        href="/studio/email"
        className="inline-flex items-center font-body text-sm text-sage hover:text-deep-forest transition-colors duration-300 mb-8"
      >
        <span className="mr-2">&larr;</span>
        All posts
      </Link>

      <p className="font-body text-xs font-semibold tracking-[0.16em] uppercase text-clay mb-3">
        Email version
      </p>
      <h1 className="font-heading text-4xl text-deep-forest font-light mb-8">
        {post.title}
      </h1>

      {isDraft(post) && (
        <p className="mb-8 bg-cream border border-clay/40 rounded-xl px-5 py-4 font-body text-sm text-charcoal/70 max-w-2xl">
          <strong className="font-semibold text-deep-forest">
            This post is still a draft.
          </strong>{" "}
          The email works and its photos will load, but the &ldquo;Read on the
          website&rdquo; button goes to a page that is not listed on the blog
          yet. Publish the post before you send.
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 items-start">
        <div className="bg-cream border border-sand rounded-2xl p-6">
          <label className="block font-body text-xs font-semibold tracking-[0.12em] uppercase text-charcoal/60 mb-2">
            Live site address
          </label>
          <input
            value={origin}
            onChange={(e) => updateOrigin(e.target.value)}
            placeholder="https://your-domain.com"
            suppressHydrationWarning
            className="w-full bg-warm-white border border-sand rounded-lg px-3 py-2 font-body text-sm text-charcoal focus:border-sage outline-none"
          />
          <p className="font-body text-xs text-charcoal/50 leading-relaxed mt-2">
            Images and links in the email point here. It must be the public
            address of the site, or photos will not load for your readers.
          </p>
          {isLocal && (
            <p className="font-body text-xs text-clay leading-relaxed mt-2">
              This is a local address — change it to your live domain before
              copying.
            </p>
          )}

          <div className="mt-6 space-y-3">
            <button
              onClick={copyRich}
              className="w-full bg-deep-forest text-warm-white font-body text-xs font-semibold tracking-[0.12em] uppercase py-3 rounded-full hover:bg-sage transition-colors duration-300"
            >
              Copy for Gmail
            </button>
            <button
              onClick={download}
              className="w-full border border-sage text-sage font-body text-xs font-semibold tracking-[0.12em] uppercase py-3 rounded-full hover:bg-sage hover:text-warm-white transition-colors duration-300"
            >
              Download .html
            </button>
            <button
              onClick={copySource}
              className="w-full font-body text-xs text-charcoal/50 hover:text-deep-forest transition-colors duration-300 py-1"
            >
              Copy HTML source
            </button>
          </div>

          {status && (
            <p className="font-body text-xs text-deep-forest mt-4">{status}</p>
          )}

          <div className="mt-6 pt-6 border-t border-sand">
            <p className="font-body text-xs font-semibold tracking-[0.12em] uppercase text-charcoal/60 mb-2">
              Suggested subject
            </p>
            <p className="font-body text-sm text-charcoal/80">
              {post.series && post.seriesDay
                ? `${post.series} · Day ${post.seriesDay}: ${post.title}`
                : post.title}
            </p>
          </div>
        </div>

        <div>
          <p className="font-body text-xs text-charcoal/50 mb-3">
            Preview (600px, as it will arrive in an inbox)
          </p>
          <iframe
            title="Email preview"
            srcDoc={html}
            className="w-full h-[900px] bg-cream border border-sand rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}
