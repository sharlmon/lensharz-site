# Lensharz website

The website of Lensharz, the baby and beauty shop at Revlon Plaza, 2nd floor, Shop No. 2, Nairobi (part of Hodari Stores).

- **Fast and live:** pages are pre-rendered at build time (every push and every 6 hours), then products, prices and stock refresh in the browser from the Hodari catalogue API (`https://hodaristores.uk/api/v1/catalog/...`), the same backend as hodaristores.uk. Only the `baby-kids` and `beauty-personal-care` categories are shown.
- **Orders:** the bag sends one WhatsApp message to the Lensharz number, with titles and prices read fresh from the catalogue.
- **Images:** product photos are resized to sharp WebP by the Hodari image service (1x and 2x).
- **Hosting:** GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

## Settings (repository variables)

| Variable | Example | Meaning |
| --- | --- | --- |
| `WHATSAPP_NUMBER` | `+2547XXXXXXXX` | The shop's WhatsApp number for orders |
| `SITE_BASE_PATH` | `/lensharz-site/` | `/` once the custom domain is set |
| `GOATCOUNTER_CODE` | `lensharz` | Optional: the GoatCounter site code, to count visits without cookies |
| `SITE_URL` | `https://sharlmon.github.io/lensharz-site` | The public address, used in order messages |

When `lensharz.shop` is ready: add it as the Pages custom domain, set `SITE_BASE_PATH=/` and `SITE_URL=https://lensharz.shop`, and the Hodari catalogue already allows that address.

## Content you can edit

- `app/data/reviews.ts`: real customer reviews, with permission. Empty shows an invitation to send one.
- `app/data/social.ts`: the home page videos (own files in `public/videos/`, or TikTok video ids) and Instagram post addresses.
- `app/data/products.ts`: nappy weight ranges and the beauty filters, from the pack text. Add new beauty products here.

## Local work

```bash
pnpm install
pnpm dev   # http://localhost:3300, catalogue calls are forwarded to the live API
```

## Search and AI answers

- `app/utils/seo.ts` builds the structured data (shop, products, FAQs, breadcrumbs, videos). Only add facts visitors can see; never ratings or reviews that customers did not give.
- `/sitemap.xml`, `/llms.txt` and `/robots.txt` are generated at each build. `robots.txt` only takes effect once the site has its own domain.
- Google Search Console: put the "HTML tag" verification code in the repository variable `GOOGLE_VERIFICATION`, then submit the sitemap.
