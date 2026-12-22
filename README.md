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

- **Deployed from:** `aniag8043-debug/work-email-builder` (public, standalone repo — the root hub repo `aniag8043-debug.github.io` and `ledger.md` were never touched).
  Commits: `4fac791b59` seed (README via Contents API) → `892d63852b` first publish (19 blobs) → `997762a701` history snippet + clean fallback subjects + print top spacing → this README QA commit.
- **GitHub Pages:** status `built`, HTTPS enforced, source `main` / root; `http://` → 301 → `https://`; live page 82,065 B, `app.js?v=1` 78,816 B, OG image 100,427 B, favicon, 7 covers, fonts and README all HTTP 200; hub 200. Repo topics 10, description/homepage set.
- **Generator sweep (in the live browser, `window.NaengsuWE4.buildEmail`):** 6 presets × 4 tones × 2 languages = 48 combinations → every one returns a subject and 6 paragraphs, no `{placeholder}` or `undefined` leaks. Empty case (no recipient / content / alt / sender) → 5 paragraphs, `[your key message]` / `[핵심 내용을 입력해 주세요]` bracket shown and the alternative paragraph omitted. Reminder switch changes the request opening line.
- **Behaviour tested live (browser, 1920×945):** first load auto-detected Korean and pre-filled the 일정 거절 · 정중·격식 sample (223 chars · 6 paragraphs · 19 sec) · `?lang=en` override → English UI · preset switch loads the new sample while on sample, otherwise keeps typed text · tone switch updates preview and stats (223 → 251 chars etc.) · reminder checkbox appears only for Request & reminder and swaps the opening to “혹시 놓치셨을까 봐 다시 한번 연락드려요!” · typing a new key message updates subject, body and stats live · **Copy subject + body** → toast “제목과 본문을 복사했습니다.” · **Copy body only** → toast “본문을 복사했습니다.” (clipboard write; clipboard read-back is blocked in this browser) · **Recent 3** keeps at most three drafts with a one-line body preview, click restores the draft, **Clear history** empties the list with a toast · **Reset** → confirm dialog → fields cleared, placeholder subject shown · reload restores language, preset, tone, relationship, fields and history from `localStorage` · language toggle swaps UI, title, meta description; typed text stays, sample swaps if still on sample.
- **Export JSON:** `downloads/work-email-request-2026-12-22.json` (4,136 B) — keys `tool`, `version`, `exportedAt`, `language`, `preset`, `tone`, `fields` (incl. `reminder: true`), `result` (`subject`, `body`, `paragraphs`, `characters`, `readSeconds`), `history` (3 entries) verified.
- **Print / Save as PDF** (real `window.print()` → PDF in downloads): KO decline formal and EN decline formal — each exactly **1 page at 594.96 × 841.92 pt (A4 portrait)**; rendered previews inspected (`we4-print-*.png`). The first proof showed the accent bar overlapping the “Work Email” heading; fixed with 5 mm print top padding and re-printed.
- **Layout checks:** no horizontal page overflow at 1920 (0 px) or 390 px (iframe clientWidth 375 = scrollWidth 375). Mobile captures used a temporary 390 px same-origin iframe injected into the live page and removed afterwards — no wrapper file was ever published.
- **Link audit (DOM, final build):** 45 links; 29 external `https://` (0 non-HTTPS); every external link except the YouTube channel carries `utm_source=webtool4&utm_medium=organic` (39 occurrences in the HTML); 28 `LAUNCH50` mentions; Gumroad 10 links (9 with `code=LAUNCH50`; the 10th is the $0+ Free Starter Kit); Amazon live 2 (`B0HX4DQXVJ`, `B0HX4LBDPH`); Etsy 9 links all `naengsustudio.etsy.com` (`4645923815`, `4646134358`, `4646145510`, shop) — live `www.` Etsy links 0; free tools 01 `prompt-builder`, 02 `habit-tracker`, 03 `weekly-timeblock` and the hub all linked. **The paid Korean Notion product page id fragment appears 0 times** in live HTML/JS/README (also enforced by the publish script, which blocks any `www.` Etsy link). 2 scripts (inline JSON-LD + `app.js?v=1`), 0 third-party requests; ad slots `#ad-slot-top`, `#ad-slot-side`, `#ad-slot-inline` empty and `display:none`.
- **OG image:** `assets/og-image-1200x630.jpg` rebuilt with `build_og.py` and inspected (Korean glyph fix applied).
- **Screenshots (`screenshots/`, local only):**
  - Desktop (1920×945): `we4-desktop-top-ko.png` · `we4-desktop-builder-ko-filled.png` · `we4-desktop-letter-ko-decline.png` · `we4-desktop-letter-en-proposal-exec.png`
  - Mobile (390×945): `we4-mobile-top-ko.png` · `we4-mobile-builder-ko.png` · `we4-mobile-letter-ko.png` · `we4-mobile-resources-ko.png` · `we4-mobile-resources-books-ko.png`
  - Print: `we4-print-letter-ko-decline.pdf` + `-p1.png` · `we4-print-letter-en-decline.pdf` + `-p1.png`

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
