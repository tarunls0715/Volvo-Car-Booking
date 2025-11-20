# Volvo Car Showroom Design Guidelines

## Design Approach

**Reference-Based: Scandinavian Luxury Automotive**
Drawing inspiration from Volvo's signature minimalist aesthetic, Tesla's product-focused approach, and Apple's premium showcase philosophy. Emphasize clean lines, generous whitespace, and exceptional photography that lets the vehicles be the hero.

**Core Principles:**
- Premium minimalism with breathing room
- Product photography as primary storytelling medium
- Scandinavian restraint: every element serves a purpose
- Trust-building through clarity and transparency

## Typography System

**Font Families:** 
- Primary: Inter or Rubik (clean, modern sans-serif via Google Fonts)
- Accent: Outfit (for headings, premium feel)

**Hierarchy:**
- Hero Headlines: 4xl to 6xl, font-weight 700
- Section Headers: 3xl to 4xl, font-weight 600
- Car Model Names: 2xl to 3xl, font-weight 700
- Specifications Labels: sm uppercase, font-weight 600, tracking-wide
- Body Text: base to lg, font-weight 400, leading-relaxed
- Technical Details: sm to base, font-weight 400

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 on desktop, py-12 on mobile
- Component gaps: gap-8 to gap-12
- Card padding: p-6 to p-8
- Container max-width: max-w-7xl with px-4 to px-8

**Grid Strategy:**
- Homepage featured cars: 2-column on tablet, 3-column on desktop
- Specification tables: 2-column on mobile, 4-column on desktop
- Image galleries: 3-4 column masonry grids
- Interior/exterior tabs: Full-width showcases with side-scrolling thumbnails

## Component Library

**Navigation:**
- Sticky header with transparent-to-solid scroll transition
- Logo left, primary navigation center, "Book Test Drive" CTA right
- Mobile: Hamburger menu with full-screen overlay

**Hero Section:**
- Full-width (100vh on desktop, 70vh on mobile) with high-quality car image
- Centered overlay content with blurred background behind text/buttons
- Model name, tagline, dual CTAs: "Explore Models" + "Book Test Drive"

**Car Catalog Cards:**
- Large landscape image (16:9 ratio)
- Model name, starting price, key spec badges (electric/hybrid icons)
- "View Details" button
- Hover: Subtle scale transform (1.02)

**Car Detail Pages:**
- Multi-section layout: Hero → Overview → Specifications → Exterior Gallery → Interior Gallery → Booking CTA
- Sticky sidebar on desktop with quick specs and booking button
- Tabbed interface for specifications (Performance, Safety, Technology, Dimensions)
- Image galleries: Primary large image with thumbnail strip below

**Specifications Display:**
- Clean table layout with alternating subtle backgrounds
- Icon + Label + Value pattern
- Grouped categories (Engine, Dimensions, Features)

**Booking Form:**
- Multi-step wizard: Select Model → Choose Date/Location → Customer Details → Confirmation
- Progress indicator at top
- Large, touch-friendly form inputs with floating labels
- Visual car summary card persists throughout booking

**Order Confirmation:**
- Centered card layout with success checkmark
- Booking reference prominently displayed
- Detailed summary (model, date, location, contact)
- Next steps section with timeline
- Email/calendar export options

## Images

**Hero Images:**
- Homepage: Dramatic full-width shot of flagship model (XC90 or EX90) in Scandinavian landscape, side-angle view
- Car Detail Pages: Each model's hero showcasing signature profile angle

**Product Images:**
- Catalog: Clean studio shots on neutral background, 3/4 front view
- Exterior Gallery: 8-12 images per model (front, rear, sides, detail shots of grille/headlights/wheels)
- Interior Gallery: Dashboard, front seats, rear seats, trunk, infotainment close-ups, 6-8 images
- Features: Contextual lifestyle shots (safety features in action, family road trip scenarios)

**Image Treatment:**
- High resolution, professional automotive photography
- Consistent lighting and angles across models
- Minimal post-processing, authentic Volvo aesthetics

## Animations

**Minimal, purposeful motion:**
- Smooth scroll between sections
- Fade-in on scroll for specification cards
- Image gallery: Elegant crossfade transitions (400ms)
- Booking progress: Smooth step transitions

## Accessibility

- All images include descriptive alt text (e.g., "Volvo XC90 Recharge exterior in Thunder Grey metallic")
- Form inputs with clear labels and validation states
- Keyboard navigation throughout booking flow
- High contrast text on images (blurred backgrounds)
- Touch targets minimum 44px for mobile