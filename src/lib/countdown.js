// Pure multi-phase weekend helper anchored to IST (+05:30).
export const getWeekendPhase = (now, targetDate, walimahDate, meetupDate) => {
  const nikkahMs = new Date(targetDate).getTime();
  const meetupDayStartMs = meetupDate
    ? new Date('2026-12-04T00:00:00+05:30').getTime()
    : nikkahMs - 37.5 * 3600 * 1000;
  const nikkahDayStartMs = new Date('2026-12-05T00:00:00+05:30').getTime();
  const walimahDayStartMs = walimahDate
    ? new Date('2026-12-06T00:00:00+05:30').getTime()
    : nikkahMs + 10.5 * 3600 * 1000;
  const walimahDayEndMs = new Date('2026-12-06T23:59:59+05:30').getTime();

  const distance = nikkahMs - now;

  if (distance >= 0) {
    let preBadge = null;
    if (now >= nikkahDayStartMs) {
      preBadge = 'Nikkah Day · After Dhur at 1:30 PM';
    } else if (now >= meetupDayStartMs) {
      preBadge = 'Celebrations Begin Tonight · Tea Party at 8:30 PM';
    }

    return {
      phase: 'countdown',
      preBadge,
      timeLeft: {
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance % 86400000) / 3600000),
        minutes: Math.floor((distance % 3600000) / 60000),
        seconds: Math.floor((distance % 60000) / 1000),
      },
    };
  }

  if (now < walimahDayStartMs) {
    return {
      phase: 'nikkah',
      badge: 'Celebrations Underway',
      message: 'Celebrations Underway · Walima Tomorrow at 10:00 AM',
      timeLeft: null,
    };
  }

  if (now <= walimahDayEndMs) {
    return {
      phase: 'walima',
      badge: 'Celebrations Underway',
      message: 'Celebrations Underway · Walima Today at 10:00 AM',
      timeLeft: null,
    };
  }

  return {
    phase: 'completed',
    badge: 'Alhamdulillah',
    message: 'Alhamdulillah — Thank you for blessing our union',
    timeLeft: null,
  };
};
