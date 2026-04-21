import { FastifyInstance } from 'fastify';
import { z } from 'zod';

const createEventSchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().optional(),
  capacity: z.number().int().positive().optional(),
  waitlistEnabled: z.boolean().default(false)
});

export async function registerEventRoutes(app: FastifyInstance) {
  app.get('/events', async () => {
    return { items: [], message: 'List events (wire to DB)' };
  });

  app.post('/events', async (request, reply) => {
    const payload = createEventSchema.parse(request.body);
    return reply.code(201).send({ id: 'evt_mock', ...payload });
  });

  app.post('/events/:eventId/qr-code', async (request) => {
    const { eventId } = request.params as { eventId: string };
    return {
      eventId,
      qrPayload: `bridge://checkin?eventId=${eventId}&sig=mock`,
      expiresAt: new Date(Date.now() + 1000 * 60 * 30).toISOString()
    };
  });
}
