const { h2k, getGroupAdmins, getRandom, generateMessageID } = require('../lib/functions');

describe('h2k', () => {
  test('returns small numbers as-is', () => {
    expect(h2k(0)).toBe(0);
    expect(h2k(1)).toBe(1);
    expect(h2k(999)).toBe(999);
  });

  test('formats thousands with K suffix', () => {
    expect(h2k(1000)).toBe('1 K');
    expect(h2k(1500)).toBe('1.5 K');
    expect(h2k(2300)).toBe('2.3 K');
    expect(h2k(10000)).toBe('10 K');
  });

  test('formats millions with M suffix', () => {
    expect(h2k(1000000)).toBe('1 M');
    expect(h2k(2500000)).toBe('2.5 M');
  });

  test('formats billions with G suffix', () => {
    expect(h2k(1000000000)).toBe('1 G');
  });

  test('handles negative numbers', () => {
    expect(h2k(-1500)).toBe('-1.5 K');
    expect(h2k(-1000000)).toBe('-1 M');
  });

  test('removes trailing .0', () => {
    expect(h2k(1000)).toBe('1 K');
    expect(h2k(10000)).toBe('10 K');
    expect(h2k(1000000)).toBe('1 M');
  });
});

describe('getGroupAdmins', () => {
  test('returns jids of admin participants', () => {
    const participants = [
      { jid: '123@s.whatsapp.net', isAdmin: true },
      { jid: '456@s.whatsapp.net', isAdmin: false },
      { jid: '789@s.whatsapp.net', isAdmin: true }
    ];
    const admins = getGroupAdmins(participants);
    expect(admins).toEqual(['123@s.whatsapp.net', '789@s.whatsapp.net']);
  });

  test('returns empty array when no admins', () => {
    const participants = [
      { jid: '123@s.whatsapp.net', isAdmin: false },
      { jid: '456@s.whatsapp.net', isAdmin: false }
    ];
    const admins = getGroupAdmins(participants);
    expect(admins).toEqual([]);
  });

  test('handles empty participants array', () => {
    const admins = getGroupAdmins([]);
    expect(admins).toEqual([]);
  });

  test('returns all jids when all are admins', () => {
    const participants = [
      { jid: 'a@s.whatsapp.net', isAdmin: true },
      { jid: 'b@s.whatsapp.net', isAdmin: true }
    ];
    const admins = getGroupAdmins(participants);
    expect(admins).toEqual(['a@s.whatsapp.net', 'b@s.whatsapp.net']);
  });
});

describe('getRandom', () => {
  test('returns string with given extension', () => {
    const result = getRandom('.png');
    expect(result).toMatch(/^\d+\.png$/);
  });

  test('returns string with .mp4 extension', () => {
    const result = getRandom('.mp4');
    expect(result).toMatch(/^\d+\.mp4$/);
  });

  test('random number is within expected range (0-9999)', () => {
    for (let i = 0; i < 50; i++) {
      const result = getRandom('.jpg');
      const num = parseInt(result);
      expect(num).toBeGreaterThanOrEqual(0);
      expect(num).toBeLessThan(10000);
    }
  });
});

describe('generateMessageID', () => {
  test('returns a hex string', () => {
    const id = generateMessageID();
    expect(id).toMatch(/^[0-9A-F]{20}$/);
  });

  test('returns uppercase hex', () => {
    const id = generateMessageID();
    expect(id).toBe(id.toUpperCase());
  });

  test('returns 20-character string (10 bytes = 20 hex chars)', () => {
    const id = generateMessageID();
    expect(id).toHaveLength(20);
  });

  test('generates unique IDs', () => {
    const ids = new Set();
    for (let i = 0; i < 100; i++) {
      ids.add(generateMessageID());
    }
    expect(ids.size).toBe(100);
  });
});
