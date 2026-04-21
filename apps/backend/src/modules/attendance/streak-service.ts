type StreakInput = {
  previousSunday: Date | null;
  checkInDate: Date;
  currentStreak: number;
  longestStreak: number;
  totalSundaysAttended: number;
  graceEnabled: boolean;
  graceAlreadyUsed: boolean;
};

export function updateSundayStreak(input: StreakInput) {
  const today = new Date(input.checkInDate);
  const previous = input.previousSunday ? new Date(input.previousSunday) : null;

  let nextCurrent = 1;
  let graceUsed = false;

  if (previous) {
    const diffDays = Math.floor((today.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 7) {
      nextCurrent = input.currentStreak + 1;
    } else if (diffDays > 7 && input.graceEnabled && !input.graceAlreadyUsed) {
      nextCurrent = input.currentStreak + 1;
      graceUsed = true;
    }
  }

  return {
    currentStreak: nextCurrent,
    longestStreak: Math.max(input.longestStreak, nextCurrent),
    totalSundaysAttended: input.totalSundaysAttended + 1,
    graceUsed
  };
}
