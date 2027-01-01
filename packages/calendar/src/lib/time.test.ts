import { describe, expect, it } from 'vitest';
import { Temporal } from 'temporal-polyfill';
import { getMinuteRange } from './time';

const TZ = 'America/New_York';

function range(start: string, end: string, date: string, timeZone = TZ) {
  return getMinuteRange(
    Temporal.Instant.from(start).toZonedDateTimeISO(timeZone),
    Temporal.Instant.from(end).toZonedDateTimeISO(timeZone),
    Temporal.PlainDate.from(date),
    timeZone
  );
}

describe('getMinuteRange across DST', () => {
  // New York repeats 1:00 to 2:00 on 2026-11-01
  it('ends a range at the clock change when its end reads before its start', () => {
    // 1:45 EDT to 1:15 EST
    expect(
      range('2026-11-01T05:45Z', '2026-11-01T06:15Z', '2026-11-01')
    ).toEqual({ startMin: 105, endMin: 120 });
  });

  it('keeps a range whose start and end read the same', () => {
    // 1:30 EDT to 1:30 EST
    expect(
      range('2026-11-01T05:30Z', '2026-11-01T06:30Z', '2026-11-01')
    ).toEqual({ startMin: 90, endMin: 120 });
  });

  it('ends at midnight when the clock change is at midnight', () => {
    // Chile goes back from 24:00 to 23:00: 23:45 to the second 23:15
    expect(
      range(
        '2026-04-05T02:45Z',
        '2026-04-05T03:15Z',
        '2026-04-04',
        'America/Santiago'
      )
    ).toEqual({ startMin: 1425, endMin: 1440 });
  });

  it('leaves other ranges on the day as they are', () => {
    // 1:15 to 1:45 EDT, 1:15 to 1:45 EST, and 1:45 EDT to 2:15 EST
    expect(
      range('2026-11-01T05:15Z', '2026-11-01T05:45Z', '2026-11-01')
    ).toEqual({ startMin: 75, endMin: 105 });
    expect(
      range('2026-11-01T06:15Z', '2026-11-01T06:45Z', '2026-11-01')
    ).toEqual({ startMin: 75, endMin: 105 });
    expect(
      range('2026-11-01T05:45Z', '2026-11-01T07:15Z', '2026-11-01')
    ).toEqual({ startMin: 105, endMin: 135 });
  });

  it('still drops a range with no length', () => {
    expect(
      range('2026-11-01T05:45Z', '2026-11-01T05:45Z', '2026-11-01')
    ).toBeNull();
  });
});
