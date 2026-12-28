# DESIGN.md — Marione Ceazar M. Mendoza Portfolio

> Living design specification for `marione.dev`. Edit any section below to guide updates to the site.

## 1. Visual Identity & Aesthetic
- **Theme:** Dark "Neural Lab / Modern Telemetry"
- **Mood:** Techy, sharp, minimal, memorable, employer-friendly
- **Key Motif:** Subtle cyan/emerald glowing grid, cursor-reactive neural constellation canvas in the hero, and a `profile.json` terminal card.

## 2. Color Tokens
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#07090e` | Primary page background |
| `--bg-elevated` | `#0c1018` | Elevated containers |
| `--surface` | `rgba(15, 20, 32, 0.78)` | Cards, pills, terminal surface |
| `--surface-hover` | `rgba(20, 27, 43, 0.92)` | Hovered card surface |
| `--text` | `#e8eef7` | Primary text |
| `--muted` | `#93a1b8` | Secondary copy, metadata |
| `--accent` | `#38e8ff` | Electric cyan primary accent |
| `--accent-2` | `#10f0a0` | Emerald signal secondary accent (DLSU nod) |
| `--border` | `rgba(148, 163, 184, 0.14)` | Subtle hairlines |
| `--border-strong` | `rgba(56, 232, 255, 0.35)` | Active/hover borders |

## 3. Typography
- **Display / Headings:** `Space Grotesk` (`500`, `600`, `700`), tight tracking (`-0.025em`)
- **Body:** `Inter` (`400`, `500`, `600`), line-height `1.65`
- **Code / Metadata / Tags:** `JetBrains Mono` (`400`, `500`, `600`)

## 4. Layout & Sections
Max container width: `1120px`, horizontal padding `1.5rem`, sticky blurred header (`70px`).

1. **Introduction (`#introduction`)** — Full-viewport hero with 2-column split (intro copy + `profile.json` terminal card), neural canvas background, status pill, CTAs, and social links.
2. **My Abouts (`#about`)** — Asymmetric 3-column bento grid (`whoami` spans 2 cols, `education`, `focus.01–03`).
3. **Projects (`#projects`)** — Filterable card grid (`All`, `Intelligent Systems`, `Web & Software`, `Tools & APIs`).
4. **Skills (`#skills`)** — 2x2 capability matrix with interactive hover pills.
5. **Contact (`#contact`)** — 2-column card with one-click email copy (`mendozaranz04@gmail.com`), GitHub/LinkedIn links, and `mailto:` contact form.

## 5. Components & Radius
- **Card Radius:** `16px` (`--radius`)
- **Contact Container Radius:** `22px`
- **Buttons:** `10px` radius; primary uses cyan→emerald linear gradient (`#38e8ff` → `#10f0a0`)
- **Pills & Badges:** `999px` full pill
- **Shadow:** `0 20px 50px rgba(0, 0, 0, 0.45)`

## 6. Motion & Interactivity
- **Scroll Progress:** Top `2px` gradient bar
- **Scroll Reveal:** `IntersectionObserver` fade-up (`opacity 0 → 1`, `translateY 20px → 0`, `0.6s ease`)
- **Hero Canvas:** Moving neural nodes with distance-based cyan links and emerald cursor links
- **Micro-interactions:** Subtle `-2px` to `-4px` hover lift on buttons/cards, blinking terminal cursor, pulsing availability dot, toast notification on copy/submit

## 7. Profile & Links
- **Name:** Marione Ceazar M. Mendoza
- **Degree:** BS Computer Science — Intelligent Systems
- **School:** De La Salle University – Dasmariñas
- **GitHub:** https://github.com/mendozaranz04
- **LinkedIn:** https://www.linkedin.com/in/marione-mendoza/
- **Email:** mendozaranz04@gmail.com
