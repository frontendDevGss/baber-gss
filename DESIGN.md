# Design Brief: Premium Barber Shop

## Purpose & Context
Luxury barber shop website for Malaysia-based grooming brand. Targets affluent clients seeking premium grooming experience with editorial sophistication and refined interactions.

## Tone & Aesthetic
**Luxury masculine refinement** — dark, elegant, sophisticated. Design honors barber shop craftsmanship with intentional hierarchy, breathing room, and smooth premium transitions. Modern yet timeless.

## Differentiation
- **Deep black luxury baseline** (`#0A0A0A`) creates sophisticated, intimate atmosphere
- **Gold accents** (`#D4AF37`) signal premium positioning, used sparingly on CTAs and key elements
- **Refined hover states** — smooth scale, precise shadows, no jarring animations
- **Editorial typography** — Fraunces serif headings convey luxury; DM Sans body remains clean and modern
- **Premium spacing & rhythm** — breathing room between sections, intentional density gradients

## Color Palette

| Token | L | C | H | Hex | Purpose |
|-------|---|---|---|-----|---------|
| Black (Primary BG) | 0.06 | 0.01 | 0 | #0A0A0A | Main background, luxury foundation |
| Gold (Accent) | 0.74 | 0.15 | 75 | #D4AF37 | CTAs, highlights, premium accents |
| Charcoal (Card BG) | 0.12 | 0.01 | 70 | #1F1F1F | Card backgrounds, depth |
| White (Text) | 0.99 | 0 | 0 | #FFFFFF | Primary text, maximum contrast |
| Muted Gray | 0.25 | 0.02 | 70 | #3A3A3A | Borders, secondary elements |

## Typography

| Type | Font | Weight | Use Case |
|------|------|--------|----------|
| Display | Fraunces (Serif) | 700 | Headings, premium voice, section titles |
| Body | DM Sans (Sans) | 400–500 | Body copy, labels, UI text |
| Mono | System | 400 | Data, code (if needed) |

## Structural Zones

| Zone | Treatment |
|------|-----------|
| Header | Gold border-b, dark bg with subtle gradient, white text |
| Hero Section | Black bg, large Fraunces heading, gold accent word, high-quality barber imagery |
| Services Grid | Cards: `bg-charcoal`, gold icon glow on hover, smooth scale 1.05 |
| CTA Buttons | Gold bg (`--primary`), black text, smooth transition, minimal shadow |
| Footer | Dark bg, gold divider line, white text, refined spacing |

## Component Patterns

**Button (Primary CTA)**:
- `bg-primary text-primary-foreground`, `hover:scale-105`, smooth transition
- Shadow: subtle elevation, no glow

**Service Card**:
- `bg-card text-foreground`, `border border-border`
- Icon: gold color, subtle glow on hover
- Hover: `scale-105`, border-color to gold, refined shadow

**Section Heading**:
- Font: Fraunces, size: clamp(1.8rem, 4vw, 2.5rem)
- Color: white with gold accent on key word
- Spacing: 1rem below, 3rem padding above

## Motion & Transitions

- **Default**: `transition-smooth` (0.3s cubic-bezier smooth easing)
- **Hover scale**: 1.05 on interactive elements
- **Entrance**: Subtle fade + 20px translateY, 0.4s ease
- **Constraints**: Max 8px translate, no bouncy animations

## Spacing & Rhythm

- **Section padding**: 4rem vertical, 2rem horizontal
- **Card gap**: 1.5rem
- **Icon size**: 3rem (48px) for service cards
- **Type hierarchy**: Heading 2rem+, body 1rem, labels 0.875rem

## Signature Details

- **Gold horizontal divider lines** separate major sections
- **Refined shadows** use chroma/lightness, not opacity alone
- **Barber imagery** uses high-quality Unsplash placeholders (barber chairs, tools, male grooming)
- **Inline SVG icons** for services: scissors, razor, beard trim, comb — rendered in gold

## Brand Specificity

**Malaysia-based brand**:
- Address footer references KL/Malaysia locations
- Contact uses Malaysian phone format (+60)
- Currency: RM for services/pricing
