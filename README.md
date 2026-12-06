# Dotweb Studio

A responsive digital agency landing page built with React, Vite, Tailwind CSS and Lucide React.

## Local development

Use Node.js 20.19+ or 22.12+ and install the locked dependencies.

```sh
npm ci
npm run dev
```

## Deployment

Set `VITE_SITE_URL` to the public HTTPS origin in the hosting provider’s build environment. The production build uses it for the canonical URL and Open Graph links. Set the build command to `npm run build` and publish `dist`. The build includes complete page content in the HTML.

Use `npm run preview` to preview the built site locally.

## Quotes and meetings

The free quote form prepares a WhatsApp message for +91 94888 88547 with the selected solution, project details and requested time in the visitor’s time zone. The visitor sends it and the studio confirms the appointment in the conversation. To also offer direct calendar booking, set `VITE_BOOKING_URL` to the studio’s public HTTPS scheduling page before building.

## Content and branding

Services, navigation, demo projects and WhatsApp message templates are in `src/content.js`. The original Dotweb Studio artwork is used in the header, footer and orbital illustrations. The optimised brand images are `public/images/dotweb-mark.webp` and `public/images/dotweb-wordmark.webp`, and the matching favicon is `public/favicon.png`.

## Image assets

The built-in ImageGen tool created the hero and demo photography. The images are compressed as WebP in `public/images`. The 1200 × 630 social preview uses the laptop artwork and Dotweb Studio typography.

- **`studio-galaxy.webp` and `studio-galaxy-small.webp`** — Use case: photorealistic-natural. Create a landscape 3:2 deep-space hero photograph for a premium digital studio website. One large tilted spiral galaxy, seen at a three-quarter angle, with refined smoky indigo and lavender arms, a soft pearl-white core and a natural, sparse star field. Emphasize fine astronomical dust lanes, graceful sweeping structure, true deep blacks and restrained contrast, like a clean observatory photograph with understated editorial color grading. The galaxy is centered slightly right of center, fully within frame, with negative space around it. Outer edges on all four sides fade naturally toward near-black (#08070D) so the picture blends into a dark web background. Quiet, expansive and sophisticated. No planets, bright lens flares, streaks, colored particle effects, typography, logos, or UI.

- **`studio-laptop.webp and studio-laptop-small.webp`** — Use case: product-mockup. Asset type: right-side image for a premium digital studio website, square-ish landscape composition. Create a high-end cinematic 3D product render of ONE open black anodized laptop floating, a 3/4 perspective view with left edge slightly closer to camera, screen fully visible, lid tilted back realistically, keyboard base visible. Laptop should span almost the full image width, fully in frame with 6 percent breathing room. Laptop screen displays a striking abstract luminous violet torus made of thousands of fine concentric fiber-optic strands, like a rippling orbital portal, luminous magenta and lavender with a deep black-purple center. A tasteful web design is visible on the screen with the only large legible words 'Ideas into impact.' in crisp white modern type aligned to the left side, orbital torus on the right, restrained hairline navigation details. Background around the laptop is very dark charcoal-black #08070b, with a restrained smoky violet backlight directly behind it and dim violet highlights tracing the laptop's edges. Black seamless studio, no horizon, no tabletop, no props or secondary devices, no captions, no text outside of the screen, no watermarks. Premium product campaign lighting, realistic materials, razor sharp, punchy but dark. Camera sees enough front of screen for readability, base is thin, asymmetrical diagonal perspective. Make the perimeter of the entire image fade to black so it can blend cleanly into a dark website.
- **`cafe.webp`** — Use case: photorealistic-natural. Asset: hero photograph inside a sophisticated fictional café demo website. Wide landscape photograph of a white ceramic cappuccino cup and saucer on an espresso-brown walnut table, on the right half of the frame, with soft cafe morning sunlight from right creating warm amber edge light. The left half of the scene is mostly softly shaded dark wood or out-of-focus dark café backdrop, for overlaid cream heading. Art-directed contemporary independent Indian coffee bar, subtle grain, calm and tactile. Low angle close-up. No humans, no text, no branding, no graphic overlay.
- **`architecture.webp`** — Use case: photorealistic-natural. Asset: editorial hero photograph inside a fictional architecture portfolio demo. Wide landscape editorial image of a monumental minimalist brutalist light-beige concrete building viewed from below, warm late afternoon light, clean sky, deep shadows and a dramatic angular structure with one recessed arch to the right. High-end architectural photography. No people, no text, no watermarks.
- **`fitness.webp`** — Use case: photorealistic-natural. Asset: wide hero photograph inside a fictional fitness landing-page demo. A female runner in black sportswear sprinting on an outdoor running track at night, body framed in the right half, dynamic three-quarter view, dark background, dramatic directional lime light tracing the outline, movement and confident energy. The left half should be a softly lit, dark area for a white or lime headline. Athletic brand campaign photo, crisp runner, no text or visible branding.
- **`ecommerce.webp`** — Use case: photorealistic-natural. Asset: hero photograph inside a premium fictional ecommerce demo. Wide landscape still life with one substantial amber glass skincare bottle, black cap, no label, centered on a warm beige plinth, with indirect light making striking decorative shadows from olive branches. Elegant beauty campaign, close-up, editorial, muted warm cream and earthy brown. No lettering, watermark, branding, or graphic overlays. Designed to crop to a right-half square panel.
