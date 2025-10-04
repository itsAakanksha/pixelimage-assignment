# Pixel Code Test Next.js Template — Tailwind v4 + NextAuth + Prisma

## Quick start
```bash
npm i
cp .env.example .env
# set NEXTAUTH_SECRET
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```


## Features Implemented
- **Orders List**: Server-side pagination, search, filters by status/priority, role-based access
- **Create Order**: Form with Zod validation, server actions, auto-revalidation
- **Order Detail**: View/edit with optimistic updates, manager controls for status/assignment
- **Auth**: Role-based authorization (USER sees own orders, MANAGER sees all)
- **UI**: Auto-filtering forms, responsive design, loading/empty states

## Trade-offs
- Used SQLite over PostgreSQL for simplicity
- Client Components only where needed (filters) to maintain SSR benefits
- Minimal CSS classes instead of component library for faster implementation
- Server actions over API routes for better DX and automatic revalidation
