# CLAUDE.md — Honeycomb Sauna Website

## Project Overview
A luxury prefab sauna brand website with a 3D modular configurator. The brand is called **HONEYCOMB** (large) with **sauna** (small) as a subtitle. Target market is the UK. The site should feel like a premium luxury product — think Tesla configurator meets high-end architecture studio. Dark, minimal, confident.

---

## Brand Identity
- **Name:** HONEYCOMB sauna
- **Logo:** Hexagonal honeycomb pattern in gold on dark background
- **Colours:**
  - Background: Near black `#0a0a0a`
  - Primary accent: Gold `#C9A84C`
  - Secondary: Warm timber tone `#8B6344`
  - Text: Off-white `#F5F0E8`
  - Surface: Dark charcoal `#141414`
- **Typography:** Clean, modern sans-serif. Suggest `Inter` or `Neue Haas Grotesk`. Large, confident headings. Minimal body text.
- **Aesthetic:** Dark luxury. Black timber. Gold honeycomb. Premium but not flashy. Every element should feel considered and deliberate.
- **Tone:** Confident, minimal, aspirational. No filler copy. Short sentences.

---

## Tech Stack
- **Frontend:** Next.js 14 (TypeScript, App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Rendering:** Three.js (via @react-three/fiber and @react-three/drei)
- **State Management:** Zustand (for configurator state)
- **Hosting:** Vercel

---

## Site Structure

### Pages
1. `/` — Landing page
2. `/configurator` — 3D modular configurator
3. `/saunas` — Product range
4. `/about` — Brand story
5. `/contact` — Lead capture form

---

## Page Details

### Landing Page `/`
- Full screen hero with a 3D or video render of a sauna in a garden setting
- Minimal text: "HONEYCOMB sauna" and a one-liner like "Modular luxury. Built around you."
- CTA button: "Build Yours" → links to `/configurator`
- Scroll reveals product highlights with smooth Framer Motion animations
- Section showcasing real product photos (black timber exterior, warm cedar interior)
- Brief section on why Honeycomb — modular, prefab, luxury, UK-made
- Footer with contact, social links, and nav

### Configurator `/configurator` ⭐ MAIN FEATURE
See full spec below.

### Product Range `/saunas`
- Grid of sauna modules with photography
- Each card shows module name, short description, price
- Clean dark cards with gold accent on hover

### About `/about`
- Brand story, craftsmanship, UK-based
- Minimal copy, strong imagery

### Contact `/contact`
- Simple lead form: Name, Email, Phone, Message
- No payments yet — just lead capture
- Confirmation message on submit

---

## Configurator Spec — Full Detail

### Concept
A 3D interactive hexagonal grid where users build their dream sauna layout by adding modular units side by side. Each hexagon is a room module. They snap together on any of their 6 sides. The user can rotate, zoom, and pan the 3D view. Price updates live.

### Camera & Controls
- Orbit controls (rotate, zoom, pan)
- Default camera angle: slightly elevated, isometric feel
- Smooth damping on camera movement
- Reset view button

### Hexagon Grid
- True hexagonal grid using flat-top or pointy-top hexagons (pointy-top preferred)
- Modules sit on a flat ground plane with subtle shadow
- Adjacent empty slots shown as faint ghost hexagons — clicking one opens the module picker
- Modules snap precisely to grid positions
- Infinite grid in all directions

### Module Types & Pricing
| Module | Label | Price |
|---|---|---|
| Sauna | Base unit — required first | £8,000 |
| Shower Room | Extension | £5,000 |
| Changing Room | Extension | £5,000 |
| Storage Room | Extension | £5,000 |
| Relaxation Room | Extension | £5,000 |


- First module placed must be a Sauna
- All subsequent modules are extensions and can be any type
- Any module can connect to any other on any side — fully flexible

### 3D Module Appearance
- Each hexagonal module is a 3D extruded hexagonal prism
- Exterior: Dark charcoal/black with wood grain texture suggestion
- Interior visible through open sides or glass panels
- Warm cedar/timber tones inside
- Soft ambient lighting with warm point lights inside each module
- Gold accent trim where modules meet
- Modules should look close to the real product photos — black timber outside, warm wood inside
- Subtle drop shadow on ground plane

### UI Layout
- Left panel: Module picker (appears when clicking a ghost hex)
  - Shows module type, icon, price
  - Click to place
- Right panel: Summary
  - List of placed modules
  - Subtotal
  - "Get a Quote" CTA button at bottom
- Top bar: HONEYCOMB sauna logo + "Reset" button + "Get a Quote" button
- Bottom: Total price displayed large — updates live as modules are added/removed
- Right click or long press a placed module to remove it

### Module Picker UI
- Appears as a floating panel near the clicked ghost hex
- Dark card with gold border
- Shows: icon, name, price
- One click to place, ESC to cancel

### Price Display
- Format: `£XX,XXX`
- Animates when price changes (count up/down effect)
- Always visible at bottom centre of screen

### Mobile
- Touch controls for orbit (pinch to zoom, drag to rotate)
- Simplified UI — panels collapse into bottom drawer
- Still fully functional on mobile

---

## Animations & Interactions
- Page transitions: smooth fade with Framer Motion
- Scroll animations: sections fade and slide up on scroll
- Hover states: subtle gold glow on interactive elements
- Module placement: satisfying snap animation when a hex is placed
- Camera: smooth easing on all movements
- Price counter: animates on change

---

## Photography / Assets
- Use real product photos provided (black timber exterior, warm cedar interior shots)
- For 3D textures: dark wood grain for exterior, light cedar grain for interior
- Gold metallic for accents

---

## Key Rules
- Gold is used sparingly as an accent only, not everywhere
- Every page must feel premium — no stock photo energy
- Copy should be short, confident, and minimal
- No clutter — whitespace (darkspace) is part of the design
- Performance matters — keep 3D optimised, use instancing where possible
- The configurator is the hero feature — everything else supports it

---

## Development Notes
- Build pages in this order: Landing → Configurator → Product Range → About → Contact
- Get the configurator hex grid working in 2D first, then add 3D extrusion
- Use Zustand store for all configurator state (placed modules, total price, selected hex)
- Keep Three.js logic in its own components, separate from UI
- Use `@react-three/fiber` for React integration, `@react-three/drei` for helpers (OrbitControls, shadows etc)
- Test on mobile early — 3D on mobile needs optimisation

---

## Out of Scope (for now)
- Payments / checkout
- User accounts
- AR view
- Backend / database
- CMS

---

## Goal
When someone lands on this site they should immediately feel like they've found something different. Not another trades website. A premium product that justifies its price. The configurator should be genuinely fun to use and make people want to build their perfect sauna. The 3D view should be impressive enough to share.
