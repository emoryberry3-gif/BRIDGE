type Input = {
  eventId: string;
  memberId: string;
  status: 'ATTENDING' | 'NOT_ATTENDING' | 'MAYBE';
  guestCount: number;
};

export function applyRsvpDecision(input: Input) {
  const capacityRemaining = 0; // TODO query DB
  if (input.status === 'ATTENDING' && capacityRemaining <= 0) {
    return {
      eventId: input.eventId,
      memberId: input.memberId,
      status: 'WAITLISTED',
      waitlistPosition: 1
    };
  }

  return {
    eventId: input.eventId,
    memberId: input.memberId,
    status: input.status,
    guestCount: input.guestCount
  };
}
