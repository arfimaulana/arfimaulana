# Landing Page

A lightweight, static landing page structure with no build step required.

## Structure

```text
.
├── index.html              # Main landing page markup
├── DESIGN.md               # Saved typography & color guidelines
├── robots.txt              # Search engine crawl rules
├── .gitignore              # Ignored local/editor files
└── assets/
    ├── css/
    │   ├── reset.css       # Base CSS reset
    │   ├── variables.css   # Theme tokens (colors, type, spacing)
    │   ├── styles.css      # Layout and component styles
    │   └── responsive.css  # Mobile and tablet breakpoints
    ├── js/
    │   └── main.js         # Lightweight interactivity
    ├── images/             # Hero images, photos, illustrations
    ├── icons/              # Favicon and UI icons
    └── fonts/              # Optional self-hosted web fonts
```

## Quick Start

Open `index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design Guidelines

See [DESIGN.md](./DESIGN.md) for the saved typography (`Geist` & `Geist Mono`) and color tokens (`#111111` primary, `#939393` secondary).
