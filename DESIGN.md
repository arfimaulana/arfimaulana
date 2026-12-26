# Design System

Saved typography and color guidelines for ongoing development.

## Typography

Loaded via Google Fonts (`Geist` and `Geist Mono`, variable weights `100..900`).

| Role | Token | Font Family | Typical Usage |
| :--- | :--- | :--- | :--- |
| Primary | `--font-sans` | `Geist` | Headings (`h1`–`h4`), paragraphs, body copy, button labels |
| Secondary | `--font-mono` | `Geist Mono` | Subheadings (`.subheading`), section labels (`.section-label`), chip labels (`.chip`), code |

### Type Tokens
- `--text-xs`: `0.75rem`
- `--text-sm`: `0.875rem`
- `--text-base`: `1rem`
- `--text-lg`: `1.125rem`
- `--text-2xl`: `1.5rem`
- `--text-4xl`: `2.5rem`
- `--tracking-tight`: `-0.025em` (headings)
- `--tracking-mono`: `0.04em` (mono labels & subheadings)

### Font Weights
- `--font-weight-regular`: `400`
- `--font-weight-medium`: `500`
- `--font-weight-semibold`: `600`
- `--font-weight-bold`: `700`

## Colors

| Role | Tokens | Value |
| :--- | :--- | :--- |
| Page background | `--color-bg` | `#F7F7F7` |
| Sticky header background | `--color-header-bg` | `rgba(247, 247, 247, 0.92)` |
| Stroke / border / divider | `--color-border`, `--color-stroke` | `#EDEDED` |
| Link / pill hover background | `--color-hover-bg` | `#F0F0F0` |
| Drop shadow (exploration cards) | `--shadow-exploration` | `0 6px 12px 0 rgba(0, 0, 0, 0.03)` |
| Primary text | `--color-text`, `--color-text-primary` | `#111111` |
| Secondary text | `--color-text-muted`, `--color-text-secondary` | `#939393` |

## Brand & Assets

- Logo: `assets/images/arfi-logo.svg` (`126×18` wordmark, rendered via `<img>` to preserve its SVG inner shadow filter).
- Avatar: `assets/images/profile.png` (`64×64` display size; squircle frame and stroke are baked into the PNG, so no extra CSS border/background is applied).

## Layout Frame

- Centered editorial column: `--container-width: 860px` (`min(100%, 860px)` on smaller viewports).
- Continuous `1px solid #EDEDED` left and right vertical strokes (`.page-frame`) spanning both the navbar and main content area (`border-inline: none` below `860px`).
- Shared horizontal padding: `--frame-padding-x: clamp(1.5rem, 6.5vw, 4.75rem)` so the navbar and all sections align vertically.

## Components

### Header / Navbar
- Sticky minimal header matching `#F7F7F7` background with backdrop blur and full-width bottom border `#EDEDED`.
- Uses `.page-frame` for the left and right `#EDEDED` side strokes matching the main content column.
- Left: brand logo (`arfi-logo.svg`).
- Right: single transparent action button (`.btn-nav`) with no background color or border.
  - Label: **Open to work**
  - Font: `Geist`, `Medium` (`--font-weight-medium`: `500`), `--text-sm` (`0.875rem`), primary text color `#111111`.
  - Icon: inline Tabler `arrow-up-right` (`18×18`, `stroke="currentColor"`).
  - Hover: text shifts to secondary `#939393` with a subtle `translate(2px, -2px)` nudge on the arrow.

### About Me Section
- Header row: `64×64` avatar (`profile.png`, borderless wrapper since the squircle frame is baked into the image) + name (`Geist`, Medium, `1.375rem`, `#111111`) + role (`Geist Mono`, Regular, `0.9375rem`, `#939393`).
- Right-aligned live Jakarta clock (`clock` Tabler icon + `HH.mm WIB in Jakarta`, `Geist Mono`, `#939393`, `tabular-nums`).
- Bio paragraph (`Geist`, `0.96875rem`, `line-height: 1.65`, `#939393`, `max-width: 39.5rem`).
- Connect row: label (`Geist`, `#939393`) + underlined `Geist Mono` links (`.mono-link`).
  - Mobile (`<= 640px`): hover cards are hidden, and `.mono-link` items render directly in primary black (`#111111`) as clickable links.
  - Hover pill state (desktop): underline removed, `#F0F0F0` background, `1px solid #EDEDED` stroke, `#111111` text, `0.5rem` radius.
  - Hover cards (`.hover-card`): `#FFFFFF` surface, `1px solid #EDEDED` stroke, `1.125rem` radius, subtle ambient shadow (`--shadow-card`), `Geist Mono` typography throughout.
    - **X:** clickable avatar & X icon (`https://x.com/arfimaulanap`), `Arfi Maulana`, `@arfimaulanap`.
    - **LinkedIn:** clickable avatar & name section (`Arfi Maulana` + inline Tabler `arrow-up-right` icon), `Product Designer`, divider, 3 experience items with years.
    - **Email:** `hello@arfimaulana.com` + interactive `Copy` button.
    - **Github:** Tabler `clock` icon + `Coming Soon`.

### Work Section
- Section label: `Work` (`Geist`, Regular, `0.875rem`, `#939393`, `margin-bottom: 1rem` / `16px`).
- Vertical list of clickable rows (`.work-link`, `gap: 0.5rem` / `8px`) aligned to the same `.page-frame` edges as the navbar and About Me section.
- Each row: `26×26` company logo from `assets/icons/companies/` (squircle shape baked into PNGs, no extra CSS border), company name (`Geist`, Regular, `0.9375rem`, `#111111`), role (`Geist`, Regular, `0.9375rem`, `#939393`), and right-aligned period (`Geist`, Regular, `0.9375rem`, `#939393`, `tabular-nums`).
- Hover state: full row highlights with `#F0F0F0` (`--color-hover-bg`, padding `4px 12px 4px 4px`, `0.5rem` radius, `margin-inline: -4px -12px` so text stays aligned with the column edges).
- Stacks cleanly below `640px` with the date aligned underneath the text.

### Products Section
- Reuses the Work section layout, typography (`Geist` label & rows), spacing (`16px` title-to-list, `8px` row gap), and `#F0F0F0` hover state (`padding: 4px 12px 4px 4px`).
- Product icons use `assets/icons/companies/UI8.png` (`26×26`, squircle frame baked into the PNG).
- Right side uses an inline Tabler `arrow-up-right` icon (`16×16`, `#939393`), shifting to `#111111` with a subtle `translate(2px, -2px)` nudge on row hover.
- Keeps the arrow aligned on the right on mobile (`<= 640px`).

### Some Kind Words (Testimonials)
- Header row: `Some kind words` (`Geist`, Regular, `0.875rem`, `#939393`, `margin-bottom: 16px` via header row) + right-aligned Tabler `arrow-left` / `arrow-right` buttons (`18×18`, `#111111` active / `#939393` disabled, `#F0F0F0` hover pill).
- Quote body: `Geist`, Regular, `0.96875rem`, `line-height: 1.65`, `#111111`.
- Author row: `28×28` squircle avatar from `assets/images/testimonial-avatar/` (squircle shape baked into PNGs, `object-fit: contain`, no extra CSS border) + name (`Geist`, Regular, `0.9375rem`, `#111111`) + role/company (`Geist`, Regular, `0.9375rem`, `#939393`).
- Testimonial items are managed in the `testimonials` array in [assets/js/main.js](./assets/js/main.js); arrows automatically activate once more than one testimonial is added.

### Explorations Section
- Header row: `Explorations` (`Geist`, Regular, `0.875rem`, `#939393`, `margin-bottom: 16px`) + right-aligned Tabler `arrow-left` / `arrow-right` buttons.
- Horizontal carousel clipped cleanly **inside** the `#EDEDED` vertical `.page-frame` strokes so cards never cross or overlap the lines (`gap: 16px`, peeking neighbors sit within the frame padding gutter).
- Supports seamless infinite looping via cloned edge cards (both arrows stay active and both side cards always peek in), arrow buttons, clicking peeking side cards, horizontal two-finger trackpad / wheel gestures, and touch swipe.
- Clicking the active card's image opens a focused image-only lightbox overlay (`rgba(17, 17, 17, 0.72)` + `8px` blur) with a floating close button and keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) support.
- Card surface: `#FFFFFF`, `1px solid #EDEDED` stroke, `padding: 4px`, `1.125rem` radius, exact drop shadow `--shadow-exploration` (`X: 0, Y: 6, Blur: 12, Spread: 0, #000000 3%`).
- Preview image slot: `4:3` aspect ratio (`3200×2400` `.webp` assets in `assets/images/explorations/`), `0.875rem` radius, `object-fit: cover`.
- Footer row: title (`Geist`, Regular, `0.9375rem`, `#111111`) left, year (`Geist`, Regular, `0.9375rem`, `#939393`, `tabular-nums`) right.

### Footer
- Left-aligned single line inside `.page-frame`, no divider border: `© <year> Arfi Maulana` (`Geist`, Regular, `0.9375rem`, `#939393`, `tabular-nums`).
- Year updates dynamically via `#year` in [assets/js/main.js](./assets/js/main.js).

## Icons

Using **Tabler Icons** (outline style, `24x24` viewBox, `stroke-width: 2`, `currentColor`).
Saved locally in `assets/icons/` (no CDN required):
- `arrow-left.svg`
- `arrow-right.svg`
- `arrow-up-right.svg`
- `clock.svg`

> Tip: Inline the SVG markup directly inside buttons/links when you want icons to inherit CSS text color (`#111111` / `#939393`) and hover states.

## Source of Truth

All CSS custom properties live in [assets/css/variables.css](./assets/css/variables.css). Base typography classes and styles live in [assets/css/styles.css](./assets/css/styles.css).
