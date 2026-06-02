# 🌌 Forage — Celestial Premium Portfolio & Interactive Showcase

Welcome to **Forage**, an ultra-premium, cinematic, and highly interactive digital portfolio and studio platform built to wow clients at first glance. Leveraging cutting-edge WebGL/Canvas mechanics, smooth hardware-accelerated animations, and sleek dark-mode aesthetics, Forage delivers an exceptional visual experience.

---

## 🌟 Executive Features (Client-Facing Visual Highlights)

### ⚡ 1. Continuous Gold Electric Border Currents
*   **The Effect**: A running gold current outline that continuously sweeps around the rounded perimeter of key showcase panels and estimate cards.
*   **Aesthetics**: Features a brilliant white-yellow core with glowing amber-gold edges, creating the impression of high-speed glowing currents flowing along a microcircuit.
*   **Interactive Velocity**: In its resting state, it flows gracefully; when hovered, it accelerates instantly to highlight focus and tactile responsiveness.

### 🎆 2. Corner Firecracker Sparklers
*   **The Effect**: An active spray of multi-colored firecracker sparkles shooting from the four shell corners of task logs and cards when hovered.
*   **Physics Engine**: Includes trajectory motion-blurred trails, physical drag, and gravitational arcing to simulate realistic burning embers.
*   **Festive Palette**: Features a glorious blend of cyan, indigo, and violet theme colors combined with vibrant amber gold, electric orange, ruby red, emerald green, and magenta sparks.

### 📊 3. Build Value Estimator
*   **The Effect**: A fully transparent investment calculation panel allowing clients to dynamically adjust screen count and choose luxury tiers (Premium Studio, Awwwards Elite, Celestial Luxury) with real-time price estimation.
*   **Glow Outline**: Styled with the continuous gold electric current borders to match the platform's visual identity.

### 🎵 4. Ethereal Audio System
*   **The Effect**: Ambient, low-frequency cosmic synthesizers playing softly in the background, paired with subtle, glass-like chime tones triggered during navigation clicks and hover actions. Fully togglable for an unobtrusive experience.

### 🎨 5. Glassmorphism & Cosmic Particle Fields
*   **The Effect**: Floating 60fps cosmic space particles reacting to cursor coordinates, supported by premium dual-layer backdrop blurs and smooth isometric scrolling courtesy of GSAP and Lenis.

---

## 🛠️ Technology Stack (Developer Specifications)

Forage is constructed using modern, performant framework standards to ensure speed, SEO perfection, and smooth animation frame rates:

*   **Core**: [Next.js](https://nextjs.org/) (React 19, TypeScript) utilizing the App Router configuration.
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with native PostCSS integrations for hardware-accelerated class transitions.
*   **Animation**: [Framer Motion](https://www.framer.com/motion/) for fluid state morphs and [GSAP](https://gsap.com/) for precision-timeline visual orchestrations.
*   **Scrolling**: [Lenis](https://lenis.darkroom.engineering/) for high-precision, non-blocking smooth physics scrolling.
*   **Icons**: [Lucide React](https://lucide.dev/) for crisp vector representations.

---

## 🚀 Getting Started (Local Development)

To run the development server locally:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) inside your web browser to view the interactive application. Modified components will instantly auto-update using Hot Module Replacement (HMR).

---

## 📁 Repository Structure

```
├── src/
│   ├── app/                # Next.js App Router (Layouts & Global CSS)
│   │   ├── globals.css     # Conic current border definitions & variables
│   │   └── page.tsx        # Main application landing page
│   └── components/
│       ├── navbar/         # Cinematic Navbar Capsules
│       ├── hero/           # Dynamic Hero Header with custom text effects
│       ├── projects/       # WorkInProgress & Showcase components
│       └── ui/             # Reusable interactive systems (Audio, Estimator, Cursors)
├── public/                 # Static asset vectors, audio chimes, & ambient layers
└── package.json            # Script commands and dependencies
```

---

## ⚡ Deployment & Hosting

Forage compiles into a highly optimized, static-ready distribution suitable for edge delivery:

*   **Build Production Bundle**:
    ```bash
    npm run build
    ```
*   **Recommended Hosting**: [Vercel](https://vercel.com/) or [Cloudflare Pages](https://pages.cloudflare.com/) for lightning-fast worldwide CDN caching and sub-second page loads.
