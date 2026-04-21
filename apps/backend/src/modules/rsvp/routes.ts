import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { applyRsvpDecision } from './service.js';

const upsertRsvpSchema = z.object({
  status: z.enum(['ATTENDING', 'NOT_ATTENDING', 'MAYBE']),
  guestCount: z.number().int().min(0).default(0)
});

export async function registerRsvpRoutes(app: FastifyInstance) {
  app.post('/events/:eventId/rsvp', async (request) => {
    const { eventId } = request.params as { eventId: string };
    const payload = upsertRsvpSchema.parse(request.body);
    return applyRsvpDecision({ eventId, memberId: 'member_mock', ...payload });
  });
}
