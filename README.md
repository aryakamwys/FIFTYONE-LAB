# FIFTYONE LAB

Next.js 16.5.3 App Router, TypeScript, GSAP, local fonts and original catalog assets.

Use Node 22 or 24. Run `npm ci`, then `npm run dev`. Production uses `npm run build` followed by `npm start`.

Set NEXT_PUBLIC_WHATSAPP_NUMBER to the verified international number (digits only) and NEXT_PUBLIC_INSTAGRAM_URL to the official https://www.instagram.com/ profile before building. Without them, checkout displays a selectable order summary and contact shortcuts lead to ordering instructions. No orders are submitted automatically. Language and quantities are stored locally.

Edit app/data.ts for bilingual product information. Prices are in thousands of rupiah. The supplied PDF lists Silk Radiance at Rp140.000. The source PDF and banner remain in Indonesian. Verify registration numbers and label instructions before adding further claims.

## Optional WordPress campaign editor

Install wordpress/fiftyone.php in wp-content/plugins on your WordPress site and activate FIFTYONE LAB Storefront. Edit the ID and EN headlines in Settings > General. Only those two public strings are exposed at /wp-json/fiftyone/v1/campaign. Set WORDPRESS_URL to the HTTPS WordPress site root before building Next.js. The homepage revalidates after 300 seconds. Blank fields, an unavailable endpoint or missing configuration use local text. Products and checkout remain in Next.js.
