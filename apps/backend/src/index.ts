import Fastify from 'fastify';
import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import jwt from '@fastify/jwt';
import { registerEventRoutes } from './modules/events/routes.js';
import { registerRsvpRoutes } from './modules/rsvp/routes.js';
import { registerCheckInRoutes } from './modules/attendance/routes.js';
import { registerAnnouncementRoutes } from './modules/announcements/routes.js';
import { registerSermonNotesRoutes } from './modules/notes/routes.js';

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(sensible);
await app.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' });

app.get('/health', async () => ({ ok: true, service: 'bridge-backend' }));

await registerEventRoutes(app);
await registerRsvpRoutes(app);
await registerCheckInRoutes(app);
await registerAnnouncementRoutes(app);
await registerSermonNotesRoutes(app);

const port = Number(process.env.PORT || 4000);
await app.listen({ port, host: '0.0.0.0' });
