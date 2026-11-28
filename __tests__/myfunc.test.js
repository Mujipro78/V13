const { getGroupAdmins, getRandom, runtime, sleep } = require('../lib/myfunc');

describe('runtime', () => {
  test('formats seconds only', () => {
    expect(runtime(1)).toBe('1 second');
    expect(runtime(30)).toBe('30 seconds');
    expect(runtime(2)).toBe('2 seconds');
  });

  test('formats minutes and seconds', () => {
    expect(runtime(61)).toBe('1 minute, 1 second');
    expect(runtime(125)).toBe('2 minutes, 5 seconds');
  });

  test('formats hours, minutes, seconds', () => {
    expect(runtime(3661)).toBe('1 hour, 1 minute, 1 second');
    expect(runtime(7265)).toBe('2 hours, 1 minute, 5 seconds');
  });

  test('formats days, hours, minutes, seconds', () => {
    expect(runtime(90061)).toBe('1 day, 1 hour, 1 minute, 1 second');
    expect(runtime(180000)).toBe('2 days, 2 hours, ');
  });

  test('handles zero seconds', () => {
    expect(runtime(0)).toBe('');
  });

  test('handles exact minutes', () => {
    expect(runtime(60)).toBe('1 minute, ');
    expect(runtime(120)).toBe('2 minutes, ');
  });

  test('handles exact hours', () => {
    expect(runtime(3600)).toBe('1 hour, ');
    expect(runtime(7200)).toBe('2 hours, ');
  });

  test('handles string input by converting to Number', () => {
    expect(runtime('30')).toBe('30 seconds');
    expect(runtime('3661')).toBe('1 hour, 1 minute, 1 second');
  });
});

describe('sleep', () => {
  test('resolves after given ms', async () => {
    const start = Date.now();
    await sleep(50);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(40);
    expect(elapsed).toBeLessThan(200);
  });

  test('returns a promise', () => {
    const result = sleep(1);
    expect(result).toBeInstanceOf(Promise);
  });
});

describe('getGroupAdmins', () => {
  test('returns jids of admin participants', () => {
    const participants = [
      { jid: '111@s.whatsapp.net', isAdmin: true },
      { jid: '222@s.whatsapp.net', isAdmin: false },
      { jid: '333@s.whatsapp.net', isAdmin: true }
    ];
    expect(getGroupAdmins(participants)).toEqual([
      '111@s.whatsapp.net',
      '333@s.whatsapp.net'
    ]);
  });

  test('returns empty array when no admins exist', () => {
    const participants = [
      { jid: '111@s.whatsapp.net', isAdmin: false }
    ];
    expect(getGroupAdmins(participants)).toEqual([]);
  });

  test('handles empty array', () => {
    expect(getGroupAdmins([])).toEqual([]);
  });
});

describe('getRandom', () => {
  test('returns string with given extension', () => {
    const result = getRandom('.webp');
    expect(result).toMatch(/^\d+\.webp$/);
  });

  test('generates number in range 0-9999', () => {
    for (let i = 0; i < 50; i++) {
      const result = getRandom('.png');
      const num = parseInt(result);
      expect(num).toBeGreaterThanOrEqual(0);
      expect(num).toBeLessThan(10000);
    }
  });
});
