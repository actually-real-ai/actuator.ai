# Actuator.ai

Static landing page: `index.html` plus media in `assets/`. GitHub Pages serves `main` from the repo root.

**Working directory = this repo.** Downloads, scrapes, conversions, generated images/videos, screenshots, ffmpeg intermediates, and other working files stay here. Do not write them to `/tmp`, `/var/tmp`, `$TMPDIR`, the home directory, or Grok session folders.

## Where files go

| Kind | Location |
|------|----------|
| Site media (WebM, posters, portraits) | `assets/` |
| Scratch (downloads, originals, conversion intermediates) | `.work/` at repo root (create if needed) |
| Page source | `index.html` |

Never use `/tmp` or equivalent as a project scratch directory.

If a tool still writes outside the repo first (Grok `image_gen` / `image_to_video` land under `~/.grok/sessions/<workspace>/<session-id>/images/` and `videos/`), copy the keepers into `assets/` or `.work/` immediately, then delete the extra copies. Do not leave the only copy in the session folder.

## Cleanup

After any task that created media or scratch files:

1. Confirm keepers exist under this repo (`assets/` or `.work/`).
2. Delete session `images/` and `videos/` copies for this workspace.
3. Delete any `/tmp` (or similar) leftovers from this task if they were created anyway.
4. Leave Grok conversation state alone (`chat_history.jsonl`, compaction, plan files). Those are not project files.

Do not commit `.work/`, `session-id`, or Grok session paths.

## Site constraints

- Brand is **Actuator.ai** (not “acuator”). It understands, programs, and actuates people the way a CEO runs a company.
- Hero and workflow clips are **WebM (VP9)**, not MP4. Keep matching `.jpg` posters. Do not reintroduce `.mp4` into the tree or git history.
- Do not claim Outset’s real customers (Microsoft, Nestlé, HubSpot, etc.). Social proof on this page is fictional.
- One self-contained HTML page. No backend. Inline CSS/JS is the existing pattern.
- Live page: https://dkarapetyan-afk.github.io/actuator.ai/
