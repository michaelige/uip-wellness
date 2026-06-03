# CLAUDE.md — United in Purpose Wellness

## Project

Static HTML/CSS site for **United in Purpose Wellness**, a wellness coaching company for **women over 55**. Focus: evidence-based healthy aging and post-menopausal wellness, citing research from **Stanford** and **Harvard**.

**Tone:** Modern, clean, minimalist, luxurious. Generous whitespace, serif headings, readable 18px body text.

## Brand tokens (use CSS variables from `css/tokens.css`)

| Name | Hex | Usage |
|------|-----|--------|
| maroon | `#751012` | Primary headings, primary CTA |
| teal | `#23515C` | Links, outline buttons, logo text |
| rose | `#B48288` | Borders, subtle accents |
| cream | `#F0EAD6` | Alternate section backgrounds |
| sage | `#C2D6C7` | Tags, icon backgrounds only—not body text |
| gold | `#D4B88F` | Sparingly: credibility badges |
| ink | `#2A2426` | Body copy |

**Fonts:** Cormorant Garamond (headings), Source Sans 3 (UI/body).

**Logo:** `assets/uipwellness-logo.svg`

## Conventions

- Static HTML first. No framework until stakeholder approval.
- Reuse `css/components.css` for header, footer, buttons, cards.
- New page sections go in page-specific CSS or a new file under `css/`.
- Match existing class names (`btn--primary`, `section--cream`, `card`, etc.).
- Accessibility: skip link, landmarks, 48px touch targets, visible `:focus-visible`, `prefers-reduced-motion` respected in `js/main.js` / CSS.
- Do not use sage green for body text on cream backgrounds.

## Page roadmap

| Page | File | Status |
|------|------|--------|
| Home | `index.html` | **Done** |
| About | `pages/about.html` | Stub — wireframe: Meet the Founder, From my heart to yours, My mission, stats bar, closing CTA |
| Services | `pages/services.html` | Stub — wireframe: How we work together (6 blocks), goal paths, How it works |
| Resources | `pages/resources.html` | Stub — wireframe: testimonial grid, article grid, featured video/research |
| Blog index | `pages/blog.html` | Stub |
| Article | `pages/article.html` | Stub — wireframe: banner, main + sidebar, related articles |
| Contact | `pages/contact.html` | Stub — wireframe: form, FAQ accordion, newsletter |

Reference wireframe: parent folder `Original-wireframe (1).png`.

## Helpful prompts

**About page:**

> Extend `pages/about.html` using the same design system as `index.html`. Sections: Meet the Founder hero, From my heart to yours (story + inset image), My mission (side-by-side), impact stats bar (500+ clients, 15 years, evidence-based), closing CTA Ready to start your journey. Keep paths relative from `pages/`.

**Services page:**

> Build `pages/services.html` with hero Wellness coaching designed for you, 6-column service grid How we work together, What's your goal with 3 paths (Post-Menopause, Healthy Aging, Energy Boost), vertical How it works steps.

**Contact page:**

> Build `pages/contact.html` with hero Let's work together, Get in touch form (name, email, message), FAQ accordion, Join the journey newsletter. No backend—forms are presentational.

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

## Out of scope for v1

- CMS, form backends, dark mode
- npm/build tooling unless explicitly requested
