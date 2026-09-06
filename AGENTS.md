# Actuator.ai / Actually Real AI

Seven static sites in this repo. Cloudflare Workers serve them; GitHub is a backup, not the live origin.

| Site | Source | Live |
|------|--------|------|
| **Actually Real AI** (umbrella corp) | `umbrella/index.html` + `umbrella/assets/` | https://actually-real-ai.com and https://www.actually-real-ai.com |
| **Actuator** (product) | `index.html` + `assets/` | https://actuator.actually-real-ai.com |
| **Defender** (product) | `defender/index.html` + `defender/assets/` | https://defender.actually-real-ai.com |
| **Entertainer** (product) | `entertainer/index.html` + `entertainer/assets/` | https://entertainer.actually-real-ai.com |
| **Minimizer** (product) | `minimizer/index.html` + `minimizer/assets/` | https://minimizer.actually-real-ai.com |
| **Maximizer** (product) | `maximizer/index.html` + `maximizer/assets/` | https://maximizer.actually-real-ai.com |
| **Predictor** (product) | `predictor/index.html` + `predictor/assets/` | https://predictor.actually-real-ai.com |

Worker names: `ara-umbrella` (apex + www), `actuator-site`, `defender-site`, `entertainer-site`, `minimizer-site`, `maximizer-site`, `predictor-site`. Wrangler configs: `umbrella/wrangler.jsonc`, `wrangler.jsonc`, `defender/wrangler.jsonc`, `entertainer/wrangler.jsonc`, `minimizer/wrangler.jsonc`, `maximizer/wrangler.jsonc`, and `predictor/wrangler.jsonc`. Actuator also has `actuator-worker.js` (`main`) so `/news/*` can resolve URL-encoded post titles. Copy each site into `.work/{umbrella,actuator,defender,entertainer,minimizer,maximizer,predictor}-dist/` before deploy so Wrangler does not upload configs or `.wrangler/` as public assets. Include `news/` in the Actuator dist copy.

**Working directory = this repo.** Downloads, scrapes, conversions, generated images/videos, screenshots, ffmpeg intermediates, and other working files stay here. Do not write them to `/tmp`, `/var/tmp`, `$TMPDIR`, the home directory, or Grok session folders.

## Where files go

| Kind | Location |
|------|----------|
| Actuator media (WebM, posters, portraits) | `assets/` |
| Defender media | `defender/assets/` |
| Entertainer media | `entertainer/assets/` |
| Minimizer media | `minimizer/assets/` |
| Maximizer media | `maximizer/assets/` |
| Predictor media | `predictor/assets/` |
| Umbrella media | `umbrella/assets/` |
| Scratch (downloads, originals, conversion intermediates, deploy copies) | `.work/` at repo root (create if needed) |
| Page source | `index.html` (Actuator), `defender/index.html`, `entertainer/index.html`, `minimizer/index.html`, `maximizer/index.html`, `predictor/index.html`, `umbrella/index.html` (org) |
| Actuator news | `news/index.html` (list) plus one HTML file per post. Worker `actuator-worker.js` serves `/news/{encodeURIComponent(title)}`. Copy `news/` into `.work/actuator-dist/` on deploy. |
| Search files | `robots.txt` and `sitemap.xml` next to each site’s `index.html` (Actuator at repo root; others in the product/org folder). Copy them into `.work/{site}-dist/` on deploy. |

Never use `/tmp` or equivalent as a project scratch directory.

If a tool still writes outside the repo first (Grok `image_gen` / `image_to_video` land under `~/.grok/sessions/<workspace>/<session-id>/images/` and `videos/`), copy the keepers into `assets/`, `defender/assets/`, `entertainer/assets/`, `minimizer/assets/`, `maximizer/assets/`, `predictor/assets/`, `umbrella/assets/`, or `.work/` immediately, then delete the extra copies. Do not leave the only copy in the session folder.

## Cleanup

After any task that created media or scratch files:

1. Confirm keepers exist under this repo (`assets/`, `defender/assets/`, `entertainer/assets/`, `minimizer/assets/`, `maximizer/assets/`, `predictor/assets/`, `umbrella/assets/`, or `.work/`).
2. Delete session `images/` and `videos/` copies for this workspace.
3. Delete any `/tmp` (or similar) leftovers from this task if they were created anyway.
4. Leave Grok conversation state alone (`chat_history.jsonl`, compaction, plan files). Those are not project files.

Do not commit `.work/`, `session-id`, `.wrangler/`, `prompt`, or Grok session paths.

## Site constraints

- Parent brand is **Actually Real AI**. Mission: augment and convert civilizational institutions into algorithms in data centers.
- Product brand is **Actuator.ai** (not “acuator”). It understands, programs, and actuates people the way a CEO runs a company.
- Product brand is **Defender**. It understands, programs, and actuates people the way a commander runs a force. Same landing template as Actuator, military application, fictional social proof only — do not claim real militaries, ministries, or defense primes.
- Product brand is **Entertainer**. It understands talent, programs the production, and actuates a studio the way a showrunner does. Same landing template, gaming studio and entertainment application, fictional social proof only — do not claim real studios, publishers, or streamers.
- Product brand is **Minimizer**. It understands any objective, programs the descent, and drives it to a minimum. Same landing template, fictional social proof only — do not claim real cost, logistics, energy, or hospital programs.
- Product brand is **Maximizer**. It understands any objective, programs the ascent, and drives it to a maximum. Same landing template, fictional social proof only — do not claim real growth, yield, or coverage programs.
- Product brand is **Predictor**. It understands any signal, programs the forecast, and ships the next call. Same landing template, fictional social proof only — do not claim real weather services, banks, hospitals, or other real forecast programs.
- Hero and workflow clips are **WebM (VP9)**, not MP4. Keep matching `.jpg` posters. Do not reintroduce `.mp4` into the tree or git history. Product filmstrip clips are muted `autoplay` + `playsinline` + `loop` (first three `preload="metadata"`, the rest `preload="none"`). Keep the `autoplay` attribute — Safari and other engines block scripted `play()` without it. IntersectionObserver pauses offscreen clips and calls `play()` again when they return; a poster play button appears only if the browser still blocks autoplay (Low Power, Data Saver). Do not strip `autoplay` in JavaScript. The org hero carousel is the same: every slide video has muted `autoplay` + `playsinline`; do not reset `currentTime` on first load (that aborts native autoplay); pause inactive slides only; advance on `ended`.
- Do not claim Outset’s real customers (Microsoft, Nestlé, HubSpot, etc.). Social proof on the Actuator page is fictional.
- Product pages include a Products dropdown in the top nav (next to Book a briefing) that links to the other five companies and https://actually-real-ai.com. The current product is marked with `aria-current="page"`.
- Every site includes Open Graph and Twitter Card tags (`og:type`, `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card=summary_large_image`). Product `og:image` is `assets/landscape.jpg` on that host; the org page uses `assets/institution.jpg`. Keep `og:url` and `rel=canonical` on the live HTTPS origin.
- Every hostname serves `/robots.txt` (allow all, Sitemap line) and `/sitemap.xml` (that host’s canonical homepage only; www uses the apex sitemap URL). Actuator’s sitemap also lists `/news` and each news post. JSON-LD: `Organization` on the org page, `SoftwareApplication` on the six product pages, `CollectionPage` / `NewsArticle` on Actuator news, publisher pointing at Actually Real AI. Do not invent offers or prices.
- Actuator news is `https://actuator.actually-real-ai.com/news`: reverse-chronological titles and summaries. The expanded post is the same path plus `/{encodeURIComponent(title)}`. Quotes in the conference post are the same fictional operators as the landing page — do not claim real conferences, venues, or attendees.
- Product pages target WCAG 2.1 AA for the landing template: labeled modal/newsletter fields, modal focus trap + Escape + restore trigger focus, labeled quote tabs, pause quote auto-advance on hover/focus and when `prefers-reduced-motion: reduce`, hamburger `aria-expanded`, close the mobile drawer on in-nav links, and run the marquee only under `prefers-reduced-motion: no-preference`. Muted product videos keep native `autoplay` even when reduced motion is set.
- Below-the-fold `<img>` tags (role cards, testimonial portraits, footer CTA, org company cards) include `width`, `height`, `loading="lazy"`, and `decoding="async"`. Do not lazy-load hero media.
- Self-contained HTML pages. Inline CSS/JS is the existing pattern. Actuator news post URLs are mapped by `actuator-worker.js`; there is still no application backend.
- Live: https://actually-real-ai.com (org), https://actuator.actually-real-ai.com (Actuator), https://defender.actually-real-ai.com (Defender), https://entertainer.actually-real-ai.com (Entertainer), https://minimizer.actually-real-ai.com (Minimizer), https://maximizer.actually-real-ai.com (Maximizer), https://predictor.actually-real-ai.com (Predictor).
