# Lensharz website

The website of Lensharz, the baby and beauty shop at Revlon Plaza, 2nd floor, Nairobi (part of Hodari Stores).

- **Live products:** products, prices and stock load in the browser from the Hodari catalogue API (`https://hodaristores.uk/api/v1/catalog/...`), the same backend as hodaristores.uk. Only the `baby-kids` and `beauty-personal-care` categories are shown.
- **Orders:** the bag sends one WhatsApp message to the Lensharz number, with titles and prices read fresh from the catalogue.
- **Hosting:** GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`.

## Settings (repository variables)

| Variable | Example | Meaning |
| --- | --- | --- |
| `WHATSAPP_NUMBER` | `+2547XXXXXXXX` | The shop's WhatsApp number for orders |
| `SITE_BASE_PATH` | `/lensharz-site/` | `/` once the custom domain is set |
| `SITE_URL` | `https://sharlmon.github.io/lensharz-site` | The public address, used in order messages |

When `lensharz.shop` is ready: add it as the Pages custom domain, set `SITE_BASE_PATH=/` and `SITE_URL=https://lensharz.shop`, and the Hodari catalogue already allows that address.

## Local work

```bash
npm ci
npm run dev   # http://localhost:3300, catalogue calls are forwarded to the live API
```
