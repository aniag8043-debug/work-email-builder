# Naengsu Studio · Micro Web Tool 04 — Work Email Builder (Polite Refusal · Notice · Request Email in 10 Seconds)

**Live:** https://aniag8043-debug.github.io/work-email-builder/ (GitHub Pages — verified 2026-12-22)
**Hub:** https://aniag8043-debug.github.io/ (untouched by this deploy — separate repository)
**Repo:** `aniag8043-debug/work-email-builder` (public, standalone — the hub repo is not modified)

A zero-cost, zero-server micro web tool: everything is client-side JavaScript (no API keys, no accounts, no cookies, no analytics, no network calls after the page loads). English + Korean live toggle (EN · 한) with automatic browser-language detection and `?lang=ko` / `?lang=en` override.

## What's inside

### 1 — Six work situations
- **Decline a meeting** — say no to an invitation kindly
- **Reschedule** — move or rearrange a meeting
- **Decline a proposal** — a polite no to an offer or quote
- **Request & reminder** — ask for a favour or follow up (a reminder switch swaps the opening line)
- **Internal notice** — team announcement & cooperation
- **Thank-you & follow-up** — gratitude after a meeting or help

### 2 — Four tones
- **Formal & polite** — polite, professional, first contact
- **Warm & friendly** — close colleague or long-time partner
- **Short & direct** — busy reader, just the point
- **For executives & clients** — most deferential and careful

### 3 — Inputs → live subject + body
- **Recipient** and **Relationship** (client / manager / colleague / vendor / candidate) — the greeting and courtesy line adapt
- **Key message** (the only required field)
- **Alternative / deadline** (optional; omitted cleanly when empty)
- **Your name** — signature line
- Every change regenerates the subject line and the letter paragraphs instantly.

### Copy, history, export, print
- **Copy subject + body** and **Copy body only** (Clipboard API with `execCommand` fallback + toast)
- **localStorage autosave** on every change (`Saved · HH:MM` indicator)
- **Recent 3 history** — the last three finished drafts (debounced snapshot + on copy); click to restore, or clear
- **Export JSON** — full state, generated result and history (`work-email-<preset>-YYYY-MM-DD.json`)
- **Print / Save as PDF** — `@media print` lays the letter out on a clean A4 portrait page

### Monetisation & traffic
- **AdSense slots reserved (3, hidden while empty):** `#ad-slot-top`, `#ad-slot-side`, `#ad-slot-inline`. `.ad-slot:empty { display: none; }` — no AdSense script is loaded yet (0원 지출).
- **Every outbound link carries `utm_source=webtool4&utm_medium=organic`** (YouTube channel link excluded).
- **Live products only:**
  - Free: Notion Korean Lite, Gumroad Free Starter Kit ($0+), micro tools 01 `prompt-builder`, 02 `habit-tracker`, 03 `weekly-timeblock`, hub
  - Gumroad, 50% off with `LAUNCH50` (code attached to every link): All-in-One Master Bundle ($39 → $19.50) · Minimalist Planner ($9 → $4.50) · 30 AI Prompts ($7 → $3.50) · Second Brain & Life OS ($12 → $6.00) · Executive AI Prompt Bible ($15 → $7.50) · New Year & Spring Pack ($9 → $4.50) · 4K Wallpaper & Backdrop Pack ($7 → $3.50) · store link
  - Amazon (live 2): Executive AI Prompt Bible — Kindle $7.99 (`B0HX4DQXVJ`) · 2027 Minimalist Daily & Weekly Planner — Paperback $14.99 (`B0HX4LBDPH`)
  - Etsy (Share & Save link `https://naengsustudio.etsy.com/` only — no `www.` Etsy links): planner `4645923815` · 4K backdrop `4646134358` · stickers `4646145510` · shop
  - Hub: https://aniag8043-debug.github.io/
  - **The paid Korean Notion product URL appears 0 times** — enforced by the publish script (it refuses to publish if the product page id fragment shows up in any file), together with any `www.` Etsy link.
- Done-CTA ribbon after the builder + full resources section + footer AI disclosure.

## Files

```
index.html                  single page (inline CSS, local fonts, semantic landmarks; loads app.js?v=1)
app.js                      all logic + EN/KO dictionary + templates + samples (no dependencies)
assets/favicon.svg          brand mark (same as the hub)
assets/og-image-1200x630.jpg  social preview (built by build_og.py)
assets/cover-*.jpg          seven product covers (800×450, copied from the hub assets)
assets/fonts/*.ttf          EB Garamond, Inter, JetBrains Mono (SIL OFL)
README.md                   this file
publish_work_email_builder.py  creates the standalone repo, uploads, enables Pages, verifies live (local only)
build_og.py                 regenerates the OG image (local only)
screenshots/                desktop + mobile + print QA captures (local only)
```

## Storage keys & privacy

- `naengsu-we-04-email-v1` — language, situation, tone, relationship, recipient, key message, alternative/deadline, sender, reminder flag, sample flag, recent-3 history
- Nothing is sent to a server. Clearing site data removes everything.

## QA record (2026-12-22, KST)

_Pending — filled after the live browser verification._

## Deploy

Served by GitHub Pages from the `main` branch (root) of `aniag8043-debug/work-email-builder`.

```bash
cd projects/zero-base-income/webtool-work-email-builder
python3 publish_work_email_builder.py        # reads $GITHUB_NAENGSUSTUDIO_PAT from the vault
```

The script creates the repo if missing, pushes changed blobs through the Git Data API, enables Pages, sets topics, waits for `built`, and verifies HTTP 200 on the live URL and its assets. It refuses to publish if the paid Korean Notion product page id fragment or a `www.` Etsy link appears in any file.

## AI disclosure

This tool's code, copy and design were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher. The footer of the page states this as well.

## License

Site copy, code and artwork © 2026 Naengsu Studio. Bundled fonts are licensed under the SIL Open Font License.
