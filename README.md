# GSpareBharat API

Backend scaffold for GSpareBharat (SpareHub Tripura). This repository contains the API, Prisma schema, seed scripts, integrations stubs, worker skeleton and basic CI.

Quickstart (local)

1. Clone
   git clone git@github.com:mconnectbharat-oss/Gsparebharat-api.git
   cd Gsparebharat-api

2. Install
   npm install

3. Create .env (copy .env.example)

4. Start Postgres + Redis (docker-compose.dev.yml) or point DATABASE_URL/REDIS_URL to services
   docker compose -f docker-compose.dev.yml up -d

5. Generate Prisma client, migrate & seed
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed

6. Run dev server
   npm run dev

API default: http://localhost:4000

Notes
- Set OPENAI_API_KEY, RAZORPAY keys, JWT_SECRET and storage creds in env before production.
