# GSpareBharat API

Backend scaffold for GSpareBharat (SpareHub Tripura). This repository contains the API, Prisma schema, seed scripts, integrations stubs, worker skeleton and basic CI.

Quickstart (local)

1. Clone
   ```bash
   git clone git@github.com:mconnectbharat-oss/Gsparebharat-api.git
   cd Gsparebharat-api
   ```

2. Install
   ```bash
   npm install
   ```

3. Create .env (copy .env.example)

4. Start Postgres + Redis (docker-compose.dev.yml) or point DATABASE_URL/REDIS_URL to services
   ```bash
   docker compose -f docker-compose.dev.yml up -d
   ```

5. Generate Prisma client, migrate & seed
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed
   ```

6. Run dev server
   ```bash
   npm run dev
   ```

API default: http://localhost:4000

Notes
- Set OPENAI_API_KEY, RAZORPAY keys, JWT_SECRET and storage creds in env before production.

Localization (Bengali and English)

This project is internationalization-ready and the initial frontend scaffolds include English by default. We recommend adding Bengali translations early for better customer experience in Tripura and neighboring regions.

- Locale files:
  - `locales/en.json` — English strings
  - `locales/bn.json` — Bengali strings

- Suggested approach:
  - Customer frontend: use `next-intl` or `next-i18next` for server- and client-side localization.
  - Admin frontend: keep English as default; add Bengali only where needed for local staff.
  - Start with content strings for core pages: Home, Product, Cart, Checkout, Garage, Account, Order Status.

- Example structure (customer frontend):
  ```
  /locales
    /en.json
    /bn.json
  ```

- Example initial Bengali translation keys to add:
  - "Find the Right Part. For the Right Vehicle." (hero)
  - Search placeholder: "Search by part number, vehicle or keyword"
  - Product page labels: "Price", "Availability", "Add to Cart", "Compatibility"
  - Cart/Checkout labels: "Shipping Address", "Payment Method", "Place Order"

Seed: Sample product categories & manufacturers

To make the frontend feel complete during testing, the seed script includes a sample manufacturer and product. We recommend seeding additional product categories and a small catalog of sample parts. Below is a suggested list of initial categories and manufacturers to include in `src/prisma/seed.ts` or an extended `prisma/seed-data.json`:

Sample manufacturers / brands:
- Mahindra
- Tata
- Maruti Suzuki
- Ashok Leyland
- Eicher
- SML Isuzu
- JCB
- Exide

Sample categories (seed these as top-level categories):
- Commercial vehicles
- Passenger vehicles
- Tractors
- Construction equipment
- Hydraulic systems
- Lubricants
- Batteries
- Tyres
- Accessories
- Workshop equipment
- Filters
- Belts
- Bearings
- Electrical components
- Lubricants (Castrol, Gulf, Shell, Servo)

Sample product skeleton (example for seed entry):
```json
{
  "sku": "GSP-P-001",
  "name": "Water Pump - Mahindra Bolero",
  "partNumber": "WP-001",
  "oemNumber": "OEM-1234",
  "brand": "Mahindra",
  "mrp": 2500,
  "sellingPrice": 2200,
  "stockQty": 10
}
```

Where to add seeds
- `src/prisma/seed.ts` — contains an upsert-based seed for manufacturers, a sample product and an admin user. Expand this script to seed the categories and additional products listed above.

Frontend notes for localization and SEO
- Use localized routes or locale subpaths (e.g., `/bn` for Bengali) for SEO and shareable links.
- Add Open Graph metadata per product and localized titles/descriptions.
- Ensure structured data (JSON-LD) includes vehicle/part metadata where appropriate.

How to extend the seed quickly
- Create a `prisma/seed-data.json` with arrays for `manufacturers`, `categories` and `products`.
- Update `src/prisma/seed.ts` to iterate those arrays and `upsert` entries so re-running the seed is idempotent.

Support
- When you are ready, I can expand the seed script to include the full list of manufacturers and categories above and add 100 sample products across categories to make the frontends feel production-ready during QA.

If you want me to proceed and add expanded seeds and Bengali locale files now, reply with `add-seeds-and-locales` and I will commit those changes into the scaffold branch (`scaffold/init`).
