# FontDale — Premium Lifestyle Mall

FontDale is a premium lifestyle mall website showcasing a curated collection of fashion, dining, home goods, and cultural experiences. The website features five main pages with responsive design that adapts to desktops, tablets, and mobile devices.

**Live Preview:** Open `index.html` in any modern web browser.

---

## File Structure

```
fontdale/
├── css/
│   ├── style.css          # Main stylesheet (design tokens, typography, components)
│   └── responsive.css     # Responsive media queries (1024px, 768px, 480px)
├── js/
│   ├── nav.js             # Navigation: active link, hamburger toggle, scroll animations
│   └── newsletter.js      # Form validation (5 validations, no regex)
├── assets/
│   └── images/            # All website images
├── index.html             # Home Page
├── directory.html         # Directory Page (tenant listing)
├── events.html            # Events Page (current & upcoming)
├── about.html             # About Us Page (history, stats, founder)
├── newsletter.html        # Newsletter Page (registration form)
└── README.md              # This file
```

---

## Pages

| Page | Description |
|------|-------------|
| **Home** | Mall tagline, location, operational hours, CTA to Directory |
| **Directory** | 6 tenant cards with name, image, category, and description |
| **Events** | Current and upcoming events with date, name, description |
| **About Us** | Mall history, stats (year opened, wings, skywalk), founder profile |
| **Newsletter** | Registration form with 5 JavaScript validations (no regex) |

---

## Technologies Used

- **HTML5** — Semantic markup with proper heading hierarchy
- **CSS3** — External stylesheets with CSS custom properties, Flexbox, and CSS Grid
- **Vanilla JavaScript** — Form validation and navigation (no frameworks)
- **Google Fonts** — [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) (serif) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) (sans-serif)

---

## Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Warm Ivory | `#F6F0E8` | Background |
| Ink Black | `#1A1814` | Primary text, buttons |
| Muted Gold | `#B8935A` | Accents, CTAs, active links |
| Sand | `#E8DFD0` | Borders, badges, subtle backgrounds |
| Warm Gray | `#6B6560` | Secondary text |
| White | `#FFFFFF` | Cards, header, inputs |

### Typography

| Style | Font | Size |
|-------|------|------|
| Display | Cormorant Garamond | 64px |
| H1 | Cormorant Garamond | 48px |
| H2 | Cormorant Garamond | 32px |
| H3 | Cormorant Garamond | 22px |
| Body | DM Sans | 16px |
| Small | DM Sans | 13px |
| Label | DM Sans | 12px |

---

## JavaScript Validations (Newsletter)

The newsletter form uses **5 validations without regex**:

1. **Name not empty** — checks `fullName.trim().length === 0`
2. **Email contains @** — checks `email.indexOf('@') === -1`
3. **Email has dot after @** — checks `domainPart.indexOf('.') === -1`
4. **Phone is numeric** — loops through chars using `charCodeAt()` (no regex)
5. **At least one interest** — counts checked checkboxes `>= 1`

---

## Responsive Breakpoints

| Breakpoint | Target | Key Changes |
|------------|--------|-------------|
| `≤ 1024px` | Tablet | 2-column grids, reduced padding |
| `≤ 768px` | Mobile | Single column, hamburger nav, stacked layouts |
| `≤ 480px` | Small | Smaller font sizes, compact buttons |

---

## Image Sources & Attribution

| Image | Source | Description |
|-------|--------|-------------|
| `hero-mall.jpg` | AI Generated (Antigravity / Google DeepMind) | Luxury mall interior with glass atrium |
| `tenant-fashion.jpg` | AI Generated (Antigravity / Google DeepMind) | European fashion boutique interior |
| `tenant-home.jpg` | AI Generated (Antigravity / Google DeepMind) | Home goods store with artisan lighting |
| `tenant-dining.jpg` | AI Generated (Antigravity / Google DeepMind) | French bistro with candlelight dining |
| `tenant-jewelry.jpg` | AI Generated (Antigravity / Google DeepMind) | Fine jewelry display on dark velvet |
| `tenant-cafe.jpg` | AI Generated (Antigravity / Google DeepMind) | Modern cafe and wine bar interior |
| `tenant-books.svg` | AI Generated (Antigravity / SVG illustration) | Bookshop illustration placeholder |
| `about-mall.svg` | AI Generated (Antigravity / SVG illustration) | Mall exterior illustration placeholder |
| `founder.svg` | AI Generated (Antigravity / SVG illustration) | Founder portrait illustration placeholder |

---

## References

1. **Original Figma Design** — [FontDale Webpage Design Frames](https://www.figma.com/design/e8aKJPLzKR8S0JpkC79bGH/FontDale-Webpage-Design-Frames) (Figma Community)
2. **Google Fonts** — [fonts.google.com](https://fonts.google.com) — Cormorant Garamond, DM Sans
3. **CSS Flexbox Guide** — [css-tricks.com/snippets/css/a-guide-to-flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
4. **CSS Grid Guide** — [css-tricks.com/snippets/css/complete-guide-grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
5. **MDN Web Docs** — [developer.mozilla.org](https://developer.mozilla.org) — HTML5, CSS3, JavaScript
6. **shadcn/ui** — [ui.shadcn.com](https://ui.shadcn.com/) — Original component library (MIT License)
7. **Unsplash** — [unsplash.com](https://unsplash.com) — Photo licensing reference (original Figma project)
8. **W3C Web Accessibility** — [w3.org/WAI](https://www.w3.org/WAI/) — Accessibility guidelines
9. **Responsive Web Design** — [developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

---

## License

This project is created for educational purposes. Original Figma design by the FontDale design team. Components based on [shadcn/ui](https://ui.shadcn.com/) (MIT License). Photos from [Unsplash](https://unsplash.com) used under Unsplash License.
