# ゴールドカップ Design System
京王閣競輪 開設記念ゴールドカップレース（GⅢ）特設サイトのためのデザインシステム

A design system for the **Keiokaku Keirin Gold Cup (GⅢ)** annual special site. It targets the
公営競技 (public-sports) tone: festive and lively, yet highly legible — built around a
gold-led palette with warm ink and vivid red accents. Fully responsive.

## Sources & context
- **Reference site (prior year):** https://web.archive.org/web/20260212185129/https://keiokaku.com/goldcup2025/
  — used as a tonal/IA reference only; **the archived assets were not directly accessible**, so all
  visuals here are original recreations in the same spirit.
- **Live series:** keiokaku.com/goldcup20XX/ (annual). Event runs ~early October over 4 race days.
- This system was authored without the official logo, typefaces, or race photography. See **Caveats**.

## What's the Gold Cup?
An annual GⅢ keirin meeting at 京王閣競輪場 (Keiokaku Velodrome, Chōfu, Tokyo) celebrating the track's
anniversary. The special site covers: 開催日程 (schedule), 注目選手 (featured riders), イベント・ファン
サービス (events & fan service), エントリー制キャンペーン (campaigns / cash-back), アクセス (access),
and links to KEIRIN.JP for ネット投票 (online betting).

---

## CONTENT FUNDAMENTALS — how copy is written
- **Language:** Japanese, polite but energetic (です・ます with exclamation for promos). Latin used
  decoratively for kickers, dates and race codes (e.g. `Featured Riders`, `10.2 THU`, `GⅢ`).
- **Voice:** event-host enthusiasm. Invitational ("〜をお楽しみください", "会場でお待ちしています").
  Promotions are punchy and benefit-first ("10,000円キャッシュバック", "先着でプレゼント♪").
- **Casing/marks:** full-width Japanese; numerals & dates often Latin/condensed. Roman numeral
  **Ⅲ** (U+2162) for the grade, not "G3". Mid-dots「・」for lists; full-width「！？」for emphasis.
- **Person:** addresses the reader as お客様 / ファン; the organizer is implicit (no "we" chest-beating).
- **Emoji:** sparing and only festive (♪ etc.) — the brand leans on typography and gold, not emoji.
- **Mandatory notes:** always include disclaimers — "※内容は予告なく変更になる場合があります",
  responsible-gambling line ("車券の購入は20歳から。のめり込みに注意…"), and KEIRIN.JP references.
- **Examples:** see `ui_kits/goldcup_site/*.jsx` for real in-context copy.

## VISUAL FOUNDATIONS
- **Color:** gold is the hero (`--gold-400` primary, full 50–900 ramp). Warm near-black **ink**
  (`--ink-900`, a gold-undertoned black) for contrast surfaces and footer. **Red** (`--red-500`) is the
  urgency/accent (締切, 投票). Green/blue only for status (受付中) and info links. Backgrounds are warm
  **cream/champagne**, never pure white. Use **1–2 background tones max** per view (cream + ink, or
  champagne for a highlighted section).
- **Type:** three roles — **Shippori Mincho B1** (premium mincho headings, the "gold cup" feel),
  **Noto Sans JP** (gothic UI + body), and condensed/poster Latin (**Oswald** for codes/dates, **Anton**
  for big numerals like countdowns and 76周年). Headings are mincho + heavy; body is gothic with generous
  line-height (1.75).
- **Backgrounds:** flat warm fills + a **radial gold glow** at the top of highlighted sections; the dark
  ink hero uses a subtle vertical gradient. **Festive diagonal stripes** (`--stripe-gold`,
  `--stripe-warning`) act as ribbon dividers / campaign tape — the main "lively" device. Photography is
  full-bleed inside cards (placeholders here).
- **Imagery vibe:** warm, high-energy race photography (intended). Placeholders use a gold cross-hatch.
- **Borders/radii:** crisp, badge-like. Radii are restrained (cards `--radius-lg` 18px, pills for
  buttons/badges). Gold hairline borders (`--gold-400/500`) on premium surfaces.
- **Shadows:** warm, gold-tinted elevation (`--shadow-sm/md/lg`), plus a **gold glow**
  (`--shadow-gold`) and a **foil ring** (outline + glow) for premium blocks.
- **Buttons:** pill-shaped. Primary = metallic gold gradient on ink text; secondary = solid ink;
  accent = red gradient (urgency); ghost = gold outline. Hover lifts `translateY(-2px)`; press drops &
  scales `0.99`. Transitions ~140–240ms on `--ease-out`.
- **Motion:** restrained — fades/lifts and a spring ease for playful chips. No infinite decorative loops.
- **Layout:** centered container (max 1160px) with fluid gutters; sticky translucent ink header with a
  gold bottom rule; mobile nav collapses to a burger drawer. Hit targets ≥44px.
- **Transparency/blur:** header uses `backdrop-filter: blur` over translucent ink; otherwise opaque.

## ICONOGRAPHY
- The system is **typography- and badge-led** rather than icon-heavy — true to public-sports posters.
- **Unicode/glyphs** carry most "iconography": the grade uses **Ⅲ** (U+2162); arrows use **→**; the
  keirin **frame-number color chips (1–9)** are encoded in `RiderCard` (white/black/red/blue/green/
  yellow/black/pink/purple) — the genre's most recognizable visual code.
- No icon font or SVG sprite is bundled (none was available from the source). **If a UI needs line
  icons, link a CDN set with matching weight** — recommend **Lucide** (`https://unpkg.com/lucide@latest`)
  at ~2px stroke, gold or ink colored — and flag the substitution. Do **not** hand-roll SVG illustrations.
- **Emoji:** festive only (♪), used sparingly in promo copy. Not used as UI icons.
- Logos/photography are **not** included — see Caveats; replace `guidelines/brand-logo.html`'s
  typographic lockup with the official logo when supplied.

---

## INDEX / manifest
**Root**
- `styles.css` — global entry (import this). `@import`s all tokens + fonts.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.
- `readme.md` — this guide. `SKILL.md` — Agent-Skill wrapper.

**Components** (`window.DesignSystem_97436f.*`)
- core: `Button`, `Badge`, `Card`, `SectionHeader`
- race: `Countdown`, `RiderCard`, `ScheduleDay`
- Cards: `components/core/buttons.card.html`, `cards.card.html`, `components/race/race.card.html`

**UI kit**
- `ui_kits/goldcup_site/` — full interactive special-site landing (`index.html`). Sections:
  Header, Hero (+ live Countdown), Schedule, Riders, Events, Campaign, Access, Footer.

**Foundation cards** (`guidelines/*.html`) — Colors, Type, Spacing, Brand specimens for the DS tab.

## Caveats
- **No official assets:** logo, typefaces, and race photography were not accessible from the archived
  site. Fonts are **Google Fonts substitutes** (Shippori Mincho B1 / Noto Sans JP / Oswald / Anton) and
  imagery is placeholder. Provide the real logo, font files, and photos to finalize.
- Rider names/dates in the UI kit are **illustrative** sample data, not an official 2026 lineup.
