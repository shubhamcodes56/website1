---
name: Aetheris Prime
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#cfc4c5'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#988e90'
  outline-variant: '#4c4546'
  surface-tint: '#c6c6c6'
  primary: '#c6c6c6'
  on-primary: '#303030'
  primary-container: '#000000'
  on-primary-container: '#757575'
  inverse-primary: '#5e5e5e'
  secondary: '#ddb7ff'
  on-secondary: '#4a0080'
  secondary-container: '#622599'
  on-secondary-container: '#d1a1ff'
  tertiary: '#c0c1ff'
  on-tertiary: '#232479'
  tertiary-container: '#000000'
  on-tertiary-container: '#6a6dc3'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0050'
  on-secondary-fixed-variant: '#622599'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#0a0565'
  on-tertiary-fixed-variant: '#3b3d90'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
typography:
  display-hero:
    fontFamily: Noto Serif
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1-luxury:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  h2-subheading:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-premium:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-meta:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.15em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-edge: 64px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 80px
---

## Brand & Style

This design system establishes an ultra-premium, "Pure Dark" aesthetic tailored for high-end e-commerce. The brand personality is mysterious, futuristic, and unapologetically luxurious. It rejects the flat design trends of the last decade in favor of a sensory-rich experience that blends **Watermorphism**—characterized by fluid overlays and organic reflections—with **Modern Skeuomorphism**, utilizing tactile depth and "pressable" 3D geometry.

The target audience consists of high-net-worth individuals who value technical sophistication and exclusivity. The UI should evoke the feeling of interacting with a high-tech physical console made of obsidian and frozen glass. Every element must feel heavy, intentional, and expensive.

## Colors

The palette is anchored in **OLED Black (#000000)** to provide infinite depth and maximize contrast for high-end displays. 

- **Primary:** Deepest Black (#000000) serves as the "infinite" canvas.
- **Atmospheric Accents:** Deep Violet (#4B0082) and Midnight Blue (#191970) are used exclusively for radial glows, inner shadows, and fluid refractive gradients, never as flat backgrounds.
- **Typography:** Pure White (#FFFFFF) ensures razor-sharp readability against the dark void.
- **Texture:** All surfaces utilize a subtle monochromatic noise grain to simulate high-end materials like brushed carbon or frosted crystal.

## Typography

The typographic hierarchy balances classic elegance with technical precision. 

**Headings** utilize **Noto Serif** to provide an editorial, boutique feel. Large display type should use tighter letter-spacing to appear more cohesive and sculptural. 

**Body Text** uses **Inter** for its neutral, highly legible character, ensuring that product descriptions are easy to digest. 

**Technical Labels** and interactive hints use **Space Grotesk** in all-caps with wide tracking. This introduces a futuristic, "high-tech" instrument vibe that complements the skeuomorphic elements.

## Layout & Spacing

The design system employs a **Fixed Grid** model for desktop to maintain the integrity of "pressable" components and curated product photography.

- **Grid:** A 12-column system with a generous 24px gutter. 
- **Margins:** Desktop margins are set at 64px to create a "letterbox" effect, focusing the user's eye on the high-depth center content.
- **Rhythm:** An 8px linear scale governs all padding and margin decisions. Vertical spacing between sections (stack-lg) is intentionally large to give the premium products "room to breathe" within the dark void.

## Elevation & Depth

Depth is the defining characteristic of this design system. We move away from traditional drop shadows toward **Tonal Skeuomorphism** and **Watermorphism**.

1.  **Refraction & Blur:** Use 40px backdrop blurs on navigation and overlays to simulate thick, frozen water.
2.  **Inner Shadows:** Instead of outer shadows, use "inner-glow" techniques (1px stroke with 20% white opacity) on top edges to simulate light hitting a physical edge.
3.  **Organic Reflections:** Use subtle, non-linear gradients that shift from #191970 to #000000 at a 45-degree angle to create the illusion of a curved, glossy surface.
4.  **Pressable State:** Active elements should look physically recessed. When "pressed," the inner shadow should darken and the element should scale down by 1-2%.

## Shapes

The shape language is a blend of **Neobrutalist structure** and **soft fluid edges**. 

Base components use a **0.5rem (Rounded)** radius for a modern feel. However, larger containers and "Watermorphic" cards use a more aggressive **1.5rem (rounded-xl)** to emphasize the organic, fluid nature of the glass overlays. 

Every interactive shape must feature a 1px "Bezel" (a semi-transparent border) that acts as a rim-light, separating the black surface from the black background.

## Components

### Buttons
Buttons are tactile objects. The "Primary" button features a deep Midnight Blue gradient, a 1px white top-stroke (highlight), and a subtle inner shadow. On hover, the Violet accent should bleed into the center like liquid ink.

### Cards
Product cards are "Neobrutalist" in structure but "Watermorphic" in finish. Use a #000000 background with a grain texture overlay. The card border is a dual-tone gradient (White to Transparent) to simulate a light source from the top-left.

### Frosted Navigation
The main navigation bar is a floating dock. It uses a high-density backdrop blur (80px) and a subtle "Frozen Water" texture—this is achieved by using a high-contrast noise mask at 2% opacity.

### Input Fields
Inputs are recessed into the interface using an inner-shadow to appear "carved" out of the black surface. The cursor and focus ring should glow with a soft Deep Violet neon effect.

### Chips & Tags
Small, pill-shaped elements with a high-gloss finish. They should look like polished obsidian beads, utilizing a sharp white "specular highlight" on the upper-left quadrant.