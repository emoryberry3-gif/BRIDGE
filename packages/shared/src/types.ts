export type AppRole = 'SUPER_ADMIN' | 'STAFF_ADMIN' | 'MINISTRY_LEADER' | 'MEMBER' | 'GUEST';

export type RSVPStatus = 'ATTENDING' | 'NOT_ATTENDING' | 'MAYBE' | 'WAITLISTED';

export interface EventSummary {
  id: string;
  name: string;
  startsAt: string;
  capacity?: number;
  attendingCount: number;
  waitlistCount: number;
}
