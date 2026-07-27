---
name: Heritage Date Collection
colors:
  surface: '#fcf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fcf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e5e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#52443f'
  inverse-surface: '#31312d'
  inverse-on-surface: '#f3f0ea'
  outline: '#85736e'
  outline-variant: '#d7c2bc'
  surface-tint: '#87503d'
  primary: '#42190a'
  on-primary: '#ffffff'
  primary-container: '#5d2e1d'
  on-primary-container: '#d8957e'
  inverse-primary: '#feb69d'
  secondary: '#b8193f'
  on-secondary: '#ffffff'
  secondary-container: '#fe516e'
  on-secondary-container: '#5b0018'
  tertiary: '#2f240a'
  on-tertiary: '#ffffff'
  tertiary-container: '#46391e'
  on-tertiary-container: '#b5a380'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcf'
  primary-fixed-dim: '#feb69d'
  on-primary-fixed: '#350f03'
  on-primary-fixed-variant: '#6b3927'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#ffb2b8'
  on-secondary-fixed: '#40000e'
  on-secondary-fixed-variant: '#91002c'
  tertiary-fixed: '#f5e0ba'
  tertiary-fixed-dim: '#d8c49f'
  on-tertiary-fixed: '#241a03'
  on-tertiary-fixed-variant: '#534529'
  background: '#fcf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e5e2dc'
typography:
  headline-display:
    fontFamily: Libre Caslon Text
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style

The design system is rooted in the concept of "Artisanal Heritage." It captures the organic, premium nature of flavored dates by blending **Modern Minimalism** with **Tactile/Skeuomorphic** elements. The goal is to evoke a sense of warmth, quality, and timelessness.

The aesthetic utilizes heavy whitespace to let product photography shine, balanced by rich, earthy textures—such as paper grains and soft linen—to mirror the physical packaging. The UI feels established yet contemporary, appealing to a discerning audience looking for healthy luxury.

Key visual pillars:
- **Heritage:** Respect for traditional cultivation through classical typography.
- **Organic Quality:** Use of natural, non-perfect shapes and warm, creamy backgrounds.
- **Premium Simplicity:** Uncluttered layouts that focus on the sensory experience of the product.

## Colors

The palette is derived directly from the deep tones of dates, chocolate, and premium packaging.

- **Primary (Deep Brown):** Used for typography and primary brand elements to convey groundedness and earthiness.
- **Secondary (Deep Burgundy):** Reserved for call-to-action elements, seasonal highlights, and premium labeling.
- **Tertiary (Warm Sand):** Used for dividers, secondary buttons, and decorative accents.
- **Neutral (Cream Surface):** The core background color. Avoid pure white (#FFFFFF) to maintain the organic, "paper-like" feel of the interface.

## Typography

This design system uses a high-contrast typographic pairing to reflect the brand's heritage and its modern e-commerce utility.

- **Headlines:** **Libre Caslon Text** provides an authoritative, editorial feel. Use this for product names, section headings, and hero messaging. It should always be set in the Primary (Deep Brown) color.
- **Body & Labels:** **Work Sans** provides a clean, professional, and highly legible counterpoint. It is used for product descriptions, navigation, and functional labels.
- **Hierarchy:** Ensure tight line-height on large headlines to maintain a "packaged" look, while keeping body text generous (1.6 line-height) for effortless reading.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop to maintain the feel of a boutique catalog, transitioning to a fluid model for mobile.

- **Desktop:** 12-column grid with a maximum width of 1280px. Centered.
- **Mobile:** Single column with 16px side margins. 
- **Rhythm:** Use an 8px base unit. Section gaps are intentionally large (80px+) to create a "gallery" effect, ensuring the user is never overwhelmed by too many products at once.
- **Padding:** Content containers should use generous internal padding (32px+) to evoke a sense of luxury and space.

## Elevation & Depth

To maintain the "Organic" feel, avoid heavy, synthetic-looking dropshadows. Depth is achieved through:

- **Tonal Layering:** Using the Tertiary (Warm Sand) color to create subtle containers on top of the Neutral (Cream) background.
- **Ambient Shadows:** Extremely soft, large-radius shadows (Blur: 30px, Opacity: 5%) using the Primary color (Deep Brown) as the shadow tint instead of black. This makes the product cards feel like they are resting gently on paper.
- **Paper Textures:** A subtle grain overlay is applied to the base background to provide a tactile, non-digital surface feel.

## Shapes

The shape language is **Soft (0.25rem)**. 

- **Containers:** Product cards and image containers use subtle rounding to feel approachable but remain structured.
- **Buttons:** Rectangular with very slight softening (4px) to mimic the edges of a high-end box or label. 
- **Iconography:** Icons should be thin-line, monolinear, and slightly organic—avoiding perfectly geometric circles or squares where possible to match the botanical logo elements.

## Components

### Buttons
- **Primary:** Deep Burgundy background, White text, 4px border radius. Bold and impactful.
- **Secondary:** Transparent background, Deep Brown 1px border. Used for "Learn More" or secondary actions.
- **Tertiary/Ghost:** Deep Brown text only, used for utility navigation.

### Cards
- **Product Cards:** Cream background with a 1px Warm Sand border. Image at the top, followed by a Caslon headline and a Work Sans price label. Use the ambient shadow on hover to "lift" the product toward the user.

### Input Fields
- **Text Inputs:** Solid Warm Sand 1px bottom-border only (no full box) to maintain a minimalist, elegant look. Labels should be small and uppercase.

### Chips & Badges
- **Status Badges:** (e.g., "Organic", "New") utilize the Secondary Burgundy color with white text, or a subtle Deep Brown outline. They should be small, using the `label-sm` typography.

### Lists
- **Product Details:** Use custom botanical bullet points (inspired by the logo's floral wreath) instead of standard dots to reinforce the brand's natural origins.