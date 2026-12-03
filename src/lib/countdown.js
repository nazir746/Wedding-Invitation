// Pure multi-phase celebration countdown helper anchored to IST (+05:30).
const IST_OFFSET_MS = 5.5 * 3600 * 1000;

const toIstDateKey = (ms) => new Date(ms + IST_OFFSET_MS).toISOString().slice(0, 10);

const istEndOfDayMs = (dateISO) => {
  const datePart = toIstDateKey(new Date(dateISO).getTime());
  return new Date(`${datePart}T23:59:59+05:30`).getTime();
};

const formatTimePhrase = (time) => (/^\d/.test(time) ? `at ${time}` : `· ${time}`);

/**
 * Compute countdown or active-celebration weekend banner for the selected events.
 */
export const getCelebrationPhase = (now, selectedEvents, fallbackEvents = []) => {
  const list = selectedEvents?.length ? selectedEvents : fallbackEvents;
  if (!list.length) {
    return { phase: 'countdown', preBadge: null, timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 } };
  }

  const primary = list.find((e) => e.id === 'nikkah') || list[0];
  const primaryMs = new Date(primary.dateISO).getTime();
  const distance = primaryMs - now;

  if (distance >= 0) {
    const nowKey = toIstDateKey(now);
    const primaryKey = toIstDateKey(primaryMs);
    let preBadge = null;

    if (nowKey === primaryKey) {
      preBadge = `${primary.title} Today ${formatTimePhrase(primary.time)}`;
    } else {
      const earlierToday = list.find(
        (ev) =>
          ev.id !== primary.id &&
          new Date(ev.dateISO).getTime() < primaryMs &&
          toIstDateKey(new Date(ev.dateISO).getTime()) === nowKey
      );
      if (earlierToday) {
        preBadge = `Celebrations Begin Tonight · ${earlierToday.shortLabel} ${formatTimePhrase(earlierToday.time)}`;
      }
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

  const remaining = list.filter((e) => now <= istEndOfDayMs(e.dateISO));
  if (remaining.length === 0) {
    return {
      phase: 'completed',
      badge: 'Alhamdulillah',
      message: 'Alhamdulillah — Thank you for blessing our union',
      timeLeft: null,
    };
  }

  const nextEv = remaining[0];
  const nowKey = toIstDateKey(now);
  const tomorrowKey = toIstDateKey(now + 86400000);
  const nextKey = toIstDateKey(new Date(nextEv.dateISO).getTime());

  let message;
  if (nowKey === nextKey) {
    const followUp = remaining[1];
    if (followUp && toIstDateKey(new Date(followUp.dateISO).getTime()) === tomorrowKey) {
      message = `Celebrations Underway · ${followUp.shortLabel} Tomorrow ${formatTimePhrase(followUp.time)}`;
    } else if (nextEv.id === 'walima') {
      message = `Celebrations Underway · Walima Today ${formatTimePhrase(nextEv.time)}`;
    } else {
      message = `Celebrations Underway · ${nextEv.title} Today ${formatTimePhrase(nextEv.time)}`;
    }
  } else if (nextKey === tomorrowKey) {
    message = `Celebrations Underway · ${nextEv.shortLabel} Tomorrow ${formatTimePhrase(nextEv.time)}`;
  } else {
    message = `Celebrations Underway · ${nextEv.title} (${nextEv.shortDate} · ${nextEv.time})`;
  }

  return {
    phase: nextEv.id,
    badge: 'Celebrations Underway',
    message,
    timeLeft: null,
  };
};
