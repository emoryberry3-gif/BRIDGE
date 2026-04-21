import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { updateSundayStreak } from './streak-service.js';

const scanSchema = z.object({
  qrPayload: z.string(),
  allowOverride: z.boolean().default(false)
});

export async function registerCheckInRoutes(app: FastifyInstance) {
  app.post('/check-ins/scan', async (request) => {
    const payload = scanSchema.parse(request.body);
    const checkIn = {
      id: 'check_mock',
      eventId: 'event_mock',
      memberId: 'member_mock',
      status: 'VERIFIED',
      checkedInAt: new Date().toISOString(),
      method: 'QR'
    };

    const streak = updateSundayStreak({
      previousSunday: new Date('2026-04-12'),
      checkInDate: new Date(),
      currentStreak: 4,
      longestStreak: 6,
      totalSundaysAttended: 12,
      graceEnabled: true,
      graceAlreadyUsed: false
    });

    return { checkIn, streak, payloadAccepted: Boolean(payload.qrPayload) };
  });

  app.post('/check-ins/manual', async () => ({ ok: true, mode: 'manual-check-in' }));
}
