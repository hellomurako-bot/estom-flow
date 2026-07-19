# Estom Flow

Estom Flow is a mobile-first personalization experience for small Etsy sellers offering print-on-demand products. This Build Week prototype lets a shopper create a **Personalized Christmas Ornament 2026**, approve the result, and download files that are ready to hand off to future commerce and fulfillment integrations.

## The problem it solves

Personalized POD orders often leave sellers manually downloading customer photos, interpreting notes, placing artwork, preparing print files, and matching those files back to an order. Estom Flow moves those steps into a guided customer experience so the approved artwork and structured order details are produced together.

## Setup

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Current prototype scope

- A gift-shopping product page for one round ornament template
- JPG/PNG upload with file type and size validation
- Circular live preview with drag-to-position, guarded movement, zoom, and reset
- Name and four-digit year fields with live preview and validation
- Automatic device-local persistence using `localStorage`
- Final approval with a unique customization ID
- Browser Canvas export of a 1200 × 1200 print-ready PNG
- Structured order JSON download
- Edit and start-over paths
- No backend, account, payment, or live Etsy/POD connection

## Architecture

The app is a client-only React + TypeScript application built with Vite.

- `src/data/productTemplates.ts` holds reusable product-template settings: product identity, print shape and size, fields, defaults, and mock price.
- `src/components/OrnamentPreview.tsx` owns the shared visual composition and constrained pointer interaction.
- `ProductPage`, `CustomizationEditor`, and `ConfirmationPage` are the three customer-flow surfaces.
- `src/lib/storage.ts` contains local persistence concerns.
- `src/lib/exportDesign.ts` renders the approved design at the template’s production resolution and creates the downloadable files.
- `App.tsx` coordinates flow state without embedding product-specific editor logic.

Additional products can be registered in `PRODUCT_TEMPLATES`; their settings can drive the same editor and export pipeline. A future product picker or route would select the active template.

## How Codex was used

Codex acted as the implementation partner: it translated the product brief into the interaction model, organized the reusable template and component architecture, built the responsive interface, added validation and exports, and ran compile and browser checks on the complete flow.

## How GPT-5.6 was used

GPT-5.6 was used for product and UX reasoning: shaping the gift-shopping tone, deciding how the personalization flow should reduce seller work, defining validation and recovery behavior, and reviewing the implementation against the customer journey and technical requirements.

## Future Etsy and POD integrations

The confirmation screen marks the two intentional integration seams in code:

1. **Etsy:** associate the customization ID with a listing or order, receive the confirmed checkout, and retrieve buyer/order metadata through OAuth-backed Etsy APIs.
2. **POD provider:** upload the generated PNG, map it to the provider’s ornament blueprint/variant, submit the production order, and sync fulfillment status and tracking.

A production system would add a backend for API credentials, webhooks, durable image/order storage, retry handling, and signed download URLs. The browser-generated JSON already contains the stable identifiers and transformation values needed for that handoff.
