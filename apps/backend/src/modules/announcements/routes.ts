import { FastifyInstance } from 'fastify';
import { z } from 'zod';

const createAnnouncementSchema = z.object({
  title: z.string().min(3),
  body: z.string().min(3),
  scope: z.enum(['ENTIRE_CHURCH', 'MINISTRY', 'AGE_GROUP', 'EVENT_ATTENDEES']),
  scheduledFor: z.string().datetime().optional(),
  sendPush: z.boolean().default(false)
});

export async function registerAnnouncementRoutes(app: FastifyInstance) {
  app.get('/announcements', async () => ({ items: [] }));

  app.post('/announcements', async (request, reply) => {
    const payload = createAnnouncementSchema.parse(request.body);
    return reply.code(201).send({ id: 'ann_mock', ...payload });
  });
}
