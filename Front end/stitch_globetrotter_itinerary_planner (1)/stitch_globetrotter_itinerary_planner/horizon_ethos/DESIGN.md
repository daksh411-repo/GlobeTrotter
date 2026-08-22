---
name: Horizon Ethos
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#39393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1b1b1c'
  surface-container: '#1f1f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353536'
  on-surface: '#e4e2e3'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#e4e2e3'
  inverse-on-surface: '#303031'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#788098'
  inverse-primary: '#565e74'
  secondary: '#c4c6d1'
  on-secondary: '#2d3039'
  secondary-container: '#434750'
  on-secondary-container: '#b2b5c0'
  tertiary: '#dec29a'
  on-tertiary: '#3e2d11'
  tertiary-container: '#231500'
  on-tertiary-container: '#957d5a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fc'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3e465b'
  secondary-fixed: '#e0e2ed'
  secondary-fixed-dim: '#c4c6d1'
  on-secondary-fixed: '#181c24'
  on-secondary-fixed-variant: '#434750'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#131314'
  on-background: '#e4e2e3'
  surface-variant: '#353536'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
The design system is built on a "Premium Explorer" narrative—balancing the precision of high-end logistics with the emotional expansiveness of global travel. It targets affluent, tech-savvy travelers who value organization as much as inspiration.

The visual style is **Modern Minimalist with Tonal Depth**. For this dark mode iteration, the system utilizes a "Deep Space" approach: expansive dark surfaces provide a focused canvas for complex itineraries, while muted, sophisticated typography establishes authority. Subtraction is favored over decoration; every element serves a functional purpose in the planning journey. The emotional response should be one of "calm capability"—the user feels in total control of their adventure, even in low-light environments.

## Colors
The palette is optimized for a dark environment, anchored by **Muted Slate** (#6F778E) as the primary brand color. This shade provides a professional, low-fatigue signal for primary actions and core structural branding.

**Steel Grey** (#747781) serves as the secondary color, used for supporting UI elements and secondary interactions. **Deep Amber** (#231500) acts as a subtle, tertiary accent for specialized status indicators. 

The background is a deep, architectural **Midnight** (#0F172A), ensuring high contrast for text while maintaining a premium, "night sky" aesthetic. Surface variations use a neutral grey scale (#787778) to define hierarchy without introducing unwanted hue shifts.

## Typography
This design system pairs **Plus Jakarta Sans** for headings with **Inter** for UI and body text. 

- **Headings:** Plus Jakarta Sans provides a friendly yet modern geometric structure. Use "Display" sizes for destination names and landing hero sections. In dark mode, these headings use high-brightness neutrals to pop against the dark background.
- **Body:** Inter is used for all functional data, descriptions, and budget figures to ensure maximum legibility at smaller sizes.
- **Labels:** Use `label-caps` for metadata, such as "Flight Number" or "Travel Date," to create a clear visual hierarchy between titles and supplemental data.
- **Budgeting:** Financial figures should always use Inter with `tabular-nums` enabled to ensure columns of prices align perfectly in itinerary summaries.

## Layout & Spacing
The layout uses a **12-column fluid grid** for desktop and a **4-column fluid grid** for mobile. 

- **Desktop (1280px+):** 24px gutters with 48px outside margins. Complex itinerary views should utilize a 3:1 ratio (main itinerary timeline vs. map/sidebar).
- **Tablet (768px - 1024px):** Gutters remain 24px; margins reduce to 24px. The sidebar usually collapses into a bottom sheet or drawer.
- **Mobile (<768px):** 16px margins. Content should be strictly vertical. Use horizontal "overflow" scrolling for budget categories or date pickers to save vertical space.

Spacing follows a linear 8px scale. Use `lg` (48px) spacing to separate major sections like "Day 1" from "Day 2" to maintain the "airy" premium feel.

## Elevation & Depth
In dark mode, depth is created primarily through **Tonal Layering** (lightening surface colors to indicate height) complemented by subtle **Ambient Shadows**. This keeps the UI feeling light and organized despite the dark palette.

- **Level 0 (Flat):** Used for the main background (#0F172A).
- **Level 1 (Low):** Slightly lighter surface. Used for static itinerary cards.
- **Level 2 (Medium):** Used for "Active" items, hover states, and navigation bars.
- **Level 3 (High):** Reserved for modals, trip summary drawers, and floating action buttons (FABs).

Avoid heavy borders; use subtle 1px strokes in **Neutral Grey** (#787778) at low opacity only when an element needs to be distinguished against an identical surface level.

## Shapes
The design system adopts a **Rounded** (0.5rem) corner language. 

- **Buttons & Inputs:** 8px (0.5rem) to provide a soft, accessible feel.
- **Cards:** 16px (1rem) for larger surface areas like hotel previews or itinerary blocks.
- **Featured Imagery:** 24px (1.5rem) for hero images of destinations to emphasize a polished, premium aesthetic.
- **Interactive Tags:** Pill-shaped (fully rounded) for flight numbers, status tags (e.g., "Confirmed"), or social sharing categories.

## Components
- **Primary Buttons:** Solid Muted Slate (#6F778E) with high-contrast text. On hover, apply a subtle luminosity increase. Use 16px horizontal padding.
- **Itinerary Cards:** Elevated surface color, Level 1 depth, 16px internal padding. Left-aligned accent border (2px) in Deep Amber for "Featured" items.
- **Input Fields:** 1px Neutral Grey border. On focus, transition to 2px Muted Slate stroke with a soft outer glow.
- **Budget Chips:** Subtle background-tinted chips using the Deep Amber tertiary color for warnings or neutral greys for standard categories.
- **Map Pins:** Custom teardrop shapes using Muted Slate with a center icon. Active pins scale up 1.2x and increase in brightness.
- **Social Share Drawer:** A slide-up sheet on mobile using Level 3 elevation.
- **Progress Stepper:** A vertical timeline for multi-city routes, using 2px Neutral Grey lines and 8px circular "nodes" to represent cities.