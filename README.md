# FIFTYONE LAB

Next.js 16.5.3 App Router, TypeScript, GSAP, local fonts and original catalog assets.

Use Node 22 or 24. Run `npm ci`, then `npm run dev`. Production uses `npm run build` followed by `npm start`.

Set NEXT_PUBLIC_WHATSAPP_NUMBER to the verified international number (digits only) and NEXT_PUBLIC_INSTAGRAM_URL to the official https://www.instagram.com/ profile before building. Without them, checkout displays a selectable order summary and contact shortcuts lead to ordering instructions. No orders are submitted automatically. Language and quantities are stored locally.

Edit app/data.ts for bilingual product information. Prices are in thousands of rupiah. The supplied PDF lists Silk Radiance at Rp140.000. The source PDF and banner remain in Indonesian. Verify registration numbers and label instructions before adding further claims.
