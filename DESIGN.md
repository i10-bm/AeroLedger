---
name: Cyber Obsidian Tax
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb2b7'
  on-tertiary: '#67001b'
  tertiary-container: '#ff516a'
  on-tertiary-container: '#5b0017'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdadb'
  tertiary-fixed-dim: '#ffb2b7'
  on-tertiary-fixed: '#40000d'
  on-tertiary-fixed-variant: '#92002a'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 48px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a high-stakes financial environment where precision meets futuristic technology. It targets a professional audience that values speed, authority, and cutting-edge security. 

The aesthetic is **Cyber-High-Contrast**, blending deep, ink-like surfaces with vibrant, luminous accents. It draws heavily from **Minimalism** and **Modern Corporate** styles but injects a sense of "Developer-Centric" precision. The UI evokes a feeling of being inside a high-security vault: dark, dense, and hyper-organized. Visual hierarchy is achieved through extreme value contrast rather than a wide range of hues.

## Colors

The palette is anchored by **Deep Obsidian (#0a0a0c)**, which serves as the primary canvas, creating an infinite-depth effect. 

- **Primary Accent:** Electric Indigo (#6366f1) is used for critical paths, primary actions, and brand indicators. It represents intelligence and flow.
- **Success/Positive:** Neon Emerald (#10b981) is utilized for tax refunds, positive balances, and completed filings.
- **Surface Tiers:** Use subtle variations of the neutral base (e.g., #111114, #1a1a1e) to separate content modules without breaking the obsidian immersion.
- **Typography:** Pure White (#ffffff) for primary text to maintain maximum legibility against the dark background, and a muted slate (#94a3b8) for secondary metadata.

## Typography

This design system utilizes **Inter** for its structural reliability and high legibility in data-dense environments. For technical labels and monospaced data points, **Geist** provides a developer-friendly, precise feel.

Headings should be set with tight letter-spacing to reinforce the "bold" personality. Use "Headline-XL" sparingly for dashboard overviews (e.g., Total Tax Liability). All labels in "Geist" should be treated with a slight tracking increase to ensure clarity against the dark UI.

## Layout & Spacing

The layout follows a **Fluid Grid** logic within a fixed maximum container. It uses a strict 4px baseline grid to ensure all elements—from icons to line heights—align perfectly.

- **Desktop (1280px+):** 12-column grid with 24px gutters. Content is centered with wide 48px side margins.
- **Tablet (768px - 1279px):** 8-column grid with 20px gutters. 
- **Mobile (Up to 767px):** 4-column grid. Padding is reduced to 16px to maximize data real estate.

Spacing between major sections should be aggressive (80px+) to allow the Obsidian background to provide "breathing room" between dense data cards.

## Elevation & Depth

In this design system, depth is communicated through **Tonal Layering** and **High-Definition Shadows**. 

1. **Base Layer:** #0a0a0c (Deep Obsidian).
2. **Surface Layer:** #111114 (Used for primary cards).
3. **Overlay Layer:** #1a1a1e (Used for modals and dropdowns).

**Shadows:** Use "Deep Neon" shadows. Instead of standard black shadows, use a very low-opacity indigo tint (#6366f1 at 15% opacity) with a large blur radius (32px) and no spread. This creates a subtle "glow" beneath active elements, suggesting they are powered by the underlying tech.

## Shapes

The design system uses **Sharp (0px)** corners for all structural components. This reinforces the "Cyber" and "Tax" themes of precision, rigidity, and unyielding accuracy. 

- **Exceptions:** Very small internal elements like checkboxes or radio inner-circles may use a 1px radius to prevent visual vibrating on high-density screens, but buttons, cards, and input fields must remain strictly rectangular.

## Components

- **Buttons:** Primary buttons are solid Electric Indigo with white text. Hover states should trigger a Neon Emerald glow. Secondary buttons are "Ghost" style: 2px solid white borders with no fill.
- **Input Fields:** Fields use a dark background (#050507) with a 1px border (#2d2d30). On focus, the border transitions to Electric Indigo with a subtle outer glow.
- **Cards:** No borders. Use the Surface Layer color (#111114) and the Deep Neon shadow to separate from the background.
- **Chips:** Small, rectangular tags with monochromatic fills (Dark Grey) and high-contrast text. Use Neon Emerald text for "Verified" or "Paid" statuses.
- **Lists:** Use thin, 1px horizontal dividers in #1a1a1e. Ensure generous vertical padding (16px) to maintain the premium, spacious feel.
- **Data Tables:** High-density, sharp rows. Header cells use the "Label-SM" typography with a subtle bottom border in Electric Indigo.