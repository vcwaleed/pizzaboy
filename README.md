# Pizzboy

Wood-fired pizza ordering web app for a pizzeria in DHA, Lahore. Built with
Next.js 16, React 19, TypeScript and Tailwind CSS 4, with PWA support.

## What it does

- **Menu** — 11 items with search, category filters (Veg, Chicken, Beef,
  Cheese, Spicy, Sides) and sorting. Prices in PKR.
- **Pizza builder** — size (9"/12"/14"), crust and extra toppings with a
  live price, quantity stepper, favourites, and "pairs well with" sides.
- **Cart** — customisation summary per item, quantity editing, working
  promo codes (WELCOME50, FREESHIP, BOGO) and a free-delivery progress bar
  (free over Rs 2,500).
- **Checkout** — contact + delivery details with validation, cash on
  delivery or card, full bill breakdown (discount, delivery, 5% GST).
- **Orders** — order confirmation, live tracking timeline
  (Placed → Preparing → On the way → Delivered) and one-tap reorder.
- **Accounts** — demo login/sign-up stored on the device, saved delivery
  details and a favourites list.
- **Offers** — promo codes that actually apply to the cart.

State (cart, orders, account, favourites) is kept in `localStorage`, so the
app works fully as a front-end demo without a backend.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Project structure

```
src/
  app/            Routes: /, /menu, /pizza/[slug], /cart, /checkout,
                  /orders, /orders/[id], /offers, /profile, /login
  components/     UI grouped by feature (cart, checkout, menu, orders…)
  lib/menu.ts     Menu data, prices, promos and pricing rules
```
