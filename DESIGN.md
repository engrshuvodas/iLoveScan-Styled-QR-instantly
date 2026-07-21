---
name: Obsidian Glass
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c6c6cf'
  on-secondary: '#2f3037'
  secondary-container: '#45464e'
  on-secondary-container: '#b4b4bd'
  tertiary: '#ffffff'
  on-tertiary: '#3c0091'
  tertiary-container: '#e9ddff'
  on-tertiary-container: '#7342dd'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e2e1eb'
  secondary-fixed-dim: '#c6c6cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#45464e'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: 0em
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 40px
  gutter: 24px
  panel-gap: 32px
---

## Brand & Style
This design system is anchored in a "Spatial UI" philosophy, prioritizing depth, luminosity, and physical presence within a digital void. The target audience includes tech enthusiasts, creative professionals, and luxury software users who value immersion and high-fidelity aesthetics. 

The visual style is **Deep Glassmorphism**. UI elements are treated as physical glass slabs floating in a dark, atmospheric space. By utilizing high-refractive blurs and delicate light-catching edges, the system evokes a sense of premium craftsmanship and futuristic sophistication. The emotional response should be one of "quiet power"—calm, expansive, and high-end.

## Colors
The palette is rooted in a deep obsidian background to provide maximum contrast for translucent layers. 

- **Primary White:** Reserved for high-priority typography, iconography, and critical interactive states.
- **Secondary Muted Grey:** Used for non-interactive metadata and tertiary labels to maintain visual hierarchy.
- **Surface Tiers:** Not defined by flat hex codes but by alpha-transparency levels (White at 5% to 15%) against the dark background.
- **Iridescent Accents:** Cyan and Violet are used sparingly as "light leaks" or thin glow strokes to indicate focus or active status.

## Typography
The system uses **Inter** for its systematic, clean, and highly legible characteristics. 

- **Headlines:** Use generous tracking (letter-spacing) on larger displays to enhance the "airy" feel. Bold weights are reserved for Display and Large Headline tiers to punctuate the layout.
- **Body:** Focused on readability with a slightly increased line-height to prevent density in glass containers.
- **Labels:** Use uppercase and increased tracking for a technical, precise "instrumental" look.

## Layout & Spacing
The layout follows a **Fluid Grid** model with high internal margins to allow the backdrop-blur effects to "breathe."

- **Margins:** Desktop layouts should utilize wide 40px - 80px side margins to isolate the floating UI from the screen edges.
- **Z-Axis Spacing:** Distance between floating panels is handled via variable padding rather than tight borders.
- **Breakpoints:**
  - **Mobile (<768px):** Containers become full-width; blur intensity is reduced by 20% for performance; 24px horizontal padding.
  - **Desktop (>1280px):** Multi-column "Stage" view with wide gutters (32px+) to emphasize the 3D depth.

## Elevation & Depth
Depth is the primary communicator of hierarchy.

- **The Backdrop:** A 40px+ Gaussian blur applied to the background through the surface.
- **Surface Strokes:** Every panel must have a 0.5px to 1px "specular highlight" inner border. The top border should be slightly brighter (White at 20%) than the bottom (White at 5%) to simulate a top-down light source.
- **Shadows:** Use extremely wide, low-opacity shadows (e.g., `box-shadow: 0 20px 50px rgba(0,0,0,0.5)`).
- **Z-Layers:** 
  - **Level 1 (Base):** Subtle 5% white tint, 40px blur.
  - **Level 2 (Modals/Popovers):** 12% white tint, 60px blur, higher shadow spread.

## Shapes
This design system utilizes a high degree of roundedness to mimic organic, polished glass lenses.

- **Panels:** Use `rounded-xl` (32px) for main application windows.
- **Buttons/Inputs:** Use `rounded-lg` (16px) or full pill-shape for smaller interactive elements.
- **Continuous Curvature:** Ensure that nested elements have a smaller radius than their parent to maintain visual harmony (concentricity).

## Components

### Buttons
- **Primary:** Solid white with black text. On hover, apply a soft cyan outer glow (15px spread).
- **Secondary (Glass):** 10% white fill, 1px white border (15% opacity). On hover, increase fill to 20%.
- **Active State:** Scale down slightly (98%) to simulate physical compression.

### Cards & Panels
- **Structure:** Use the "Deep Glass" specification.
- **Interaction:** Cards should "lift" (increase shadow and scale) when hovered, revealing a faint iridescent gradient stroke.

### Input Fields
- **Default:** Ghost-style with only a bottom border or a very faint 5% glass fill.
- **Focus:** The border transitions to a cyan-to-violet gradient, and the background blur intensity increases.

### Chips & Tags
- **Style:** Small, pill-shaped glass elements. Use the `label-sm` typography. 

### Lists
- **Separators:** Do not use full-width lines. Use 12px vertical gaps between glass list items or thin, centered 1px lines at 10% opacity.