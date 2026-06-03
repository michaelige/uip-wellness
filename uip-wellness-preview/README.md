# United in Purpose Wellness — Home Preview

Boss-ready static preview: branded design system + fully styled Home page, aligned to the wireframe and brand style guides.

## Preview locally

From this folder, start a simple server (recommended—fonts and images load reliably):

```bash
cd "/Users/sb199114.local/Downloads/uip wellness/uip-wellness-preview"
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

Alternatively, open `index.html` directly; some browsers may block external fonts or Unsplash images on `file://`.

## Share with your boss

1. **Zip** this entire `uip-wellness-preview` folder and send it.
2. **Netlify Drop**: drag the folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop) for a public URL (no account required for quick demos).

## Project structure

| Path | Purpose |
|------|---------|
| `index.html` | Home page (complete) |
| `pages/*.html` | Stub pages for nav (coming soon placeholders) |
| `css/tokens.css` | Brand color & typography variables |
| `css/base.css` | Reset, type scale, layout utilities |
| `css/components.css` | Header, footer, buttons, cards, carousel |
| `css/home.css` | Home-only section layouts |
| `js/main.js` | Mobile nav + testimonial carousel |
| `assets/uipwellness-logo.svg` | Official logo |

## Brand tokens

| Token | Hex | Use |
|-------|-----|-----|
| Maroon | `#751012` | Headings, primary CTA |
| Teal | `#23515C` | Links, secondary buttons |
| Rose | `#B48288` | Borders, accents |
| Cream | `#F0EAD6` | Section backgrounds |
| Sage | `#C2D6C7` | Tags, icon circles |
| Gold | `#D4B88F` | Research badges |
| Ink | `#2A2426` | Body text |

**Fonts:** Cormorant Garamond (headings), Source Sans 3 (body, 18px base).

## Next steps (Claude Code)

See `CLAUDE.md` for audience context, page roadmap, and copy-paste prompts to build remaining wireframe pages.

```bash
git init
```

Then open this folder in Claude Code.

## Notes

- Placeholder photos from Unsplash require internet when previewing.
- Forms are visual only (no backend in v1).
