# BRIDGE Church App Monorepo

A production-minded starter monorepo for a mobile-first church platform:
- Mobile app (React Native + Expo)
- Web admin dashboard (Next.js)
- Backend API (Node.js + TypeScript + Fastify)
- PostgreSQL schema and migration-ready SQL

## Quick Start

1. Copy `.env.example` files where provided.
2. Run PostgreSQL and Redis locally.
3. Start backend, admin, and mobile in separate terminals.

## Workspace Layout

- `docs/` Product architecture and MVP planning
- `apps/backend/` API, domain logic, realtime gateway
- `apps/admin/` Next.js admin dashboard starter
- `apps/mobile/` Expo mobile app starter
- `packages/shared/` Shared types and constants
