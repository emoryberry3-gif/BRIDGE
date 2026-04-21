import { FastifyInstance } from 'fastify';
import { z } from 'zod';

const noteSchema = z.object({
  title: z.string(),
  scriptureRefs: z.array(z.string()).default([]),
  contentRichText: z.record(z.any()),
  bulletPoints: z.array(z.string()).default([]),
  scheduledFor: z.string().datetime().optional()
});

export async function registerSermonNotesRoutes(app: FastifyInstance) {
  app.get('/sermon-notes', async () => ({ items: [] }));

  app.post('/sermon-notes', async (request, reply) => {
    const payload = noteSchema.parse(request.body);
    return reply.code(201).send({ id: 'note_mock', status: 'DRAFT', ...payload });
  });
}
