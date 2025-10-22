# Wobble Waffle Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by modern food hospitality brands (Milk Bar, Flour Bakery) combined with Airbnb's warmth and approachability. Cute yet sophisticated aesthetic achieved through soft color palette with clean, confident typography.

## Color Palette

**Light Mode:**
- Primary Background: Cream/Beige (40 15% 95%)
- Primary Brand: Powder Pink (340 60% 85%)
- Accent: Dark Pink (340 70% 55%)
- Neutral Dark: Near Black (0 0% 15%)
- Pure White: (0 0% 100%)

**Dark Mode:**
- Background: Deep Charcoal (0 0% 10%)
- Card Surfaces: (0 0% 15%)
- Primary: Powder Pink (340 50% 75%)
- Accent: Dark Pink (340 60% 60%)

## Typography

**Font Stack:**
- Headings: 'Questrial' (Google Fonts) - geometric sans with personality
- Body: 'Inter' (Google Fonts) - clean, readable

**Scale:**
- Hero Headline: text-5xl md:text-7xl, font-bold
- Section Titles: text-3xl md:text-5xl, font-bold
- Card Headers: text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg, font-normal
- Small Text: text-sm

## Layout System

**Spacing Primitives:** Use units of 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-6 md:gap-8
- Container max-width: max-w-7xl

**Grid Patterns:**
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns (md:grid-cols-2)
- Desktop: 3 columns for features (lg:grid-cols-3)

## Navigation

**Header Design:**
- Fixed position with blur backdrop (backdrop-blur-lg bg-cream/90)
- Logo left, navigation center (hidden on mobile), CTA right
- Hamburger menu: top-right, powder pink icon (md:hidden)
- Mobile menu: Full-screen overlay, sections stack vertically with generous py-6 spacing
- Height: h-20

## Components

**Hero Section (100vh):**
- Full-width image background: waffle close-up with syrup drip, warm lighting
- Centered content overlay with gradient backdrop (from-dark-pink/20 to-transparent)
- Headline + subheadline + dual CTA buttons (primary solid dark pink, secondary outline white with blur background)
- Floating trust badge: "Since 2024" or location indicator

**Menu Showcase (2-column md, 3-column lg):**
- Waffle cards with rounded-2xl borders
- Image top, content padding p-6
- Hover: slight scale (scale-105) and shadow lift
- Each card: image, name, description, price tag (dark pink circle)

**Location Finder:**
- Split layout: Map placeholder left (60%), schedule/locations right (40%)
- Daily schedule cards with icon, location, time
- "Find Us Today" CTA button

**Story Section:**
- Asymmetric: Large image left (55%), text content right (45%)
- Image: Behind-the-scenes waffle making
- Text: Brand story, values, founder note
- Soft powder pink background

**Instagram Feed:**
- 4-column grid (2 on mobile)
- Square images with subtle hover overlay (dark-pink/20)
- "Follow @WobbleWaffle" CTA below

**Newsletter/Footer:**
- Newsletter: Centered, powder pink background, inline email form with dark pink submit
- Footer: 4-column grid (stack on mobile)
  - Column 1: Logo + tagline
  - Column 2: Quick Links (Menu, Locations, About)
  - Column 3: Contact (Email, Phone, Social icons)
  - Column 4: Hours of Operation
- Bottom bar: Copyright, designed by credit

## Interactive Elements

**Buttons:**
- Primary: bg-dark-pink, text-white, rounded-full, px-8 py-3
- Outline (on images): border-2 border-white text-white backdrop-blur-md bg-white/10
- Hover states: Native button transforms only

**Cards:**
- Border: border powder-pink
- Shadow: shadow-lg on hover
- Rounded: rounded-2xl
- Transition: transition-all duration-300

**Form Inputs:**
- Rounded-lg, border-powder-pink
- Focus: ring-2 ring-dark-pink
- Background matches mode (light cream, dark charcoal)

## Images

**Required Images:**
1. **Hero Image:** Full-width dramatic waffle close-up, golden crispy texture, syrup dripping, warm morning light, shallow depth of field
2. **Menu Items (6-8):** Individual waffle creations, overhead shots, colorful toppings
3. **Story Image:** Candid founder photo at waffle cart, genuine smile, outdoor setting
4. **Instagram Grid (8):** Customer photos, waffle artistry, cart setups, happy customers
5. **Map Placeholder:** Illustrated city map with cart icon markers

All images should have warm color grading to complement powder pink/cream palette.

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (stack everything, hamburger menu, single column)
- Tablet: 768-1024px (2 columns, compact header)
- Desktop: > 1024px (3 columns, full navigation)

**Mobile Menu Behavior:**
- Slide-in from right: translate-x-full to translate-x-0
- Overlay: backdrop with bg-black/50
- Sections display as vertical list with py-6 spacing per item
- Close icon: top-right absolute positioning