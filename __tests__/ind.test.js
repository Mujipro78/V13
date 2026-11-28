const ind = require('../recode/ind');

describe('paymentstore', () => {
  test('returns payment info string with owner number', () => {
    const result = ind.paymentstore('6285789004732');
    expect(result).toContain('PAYMENT STORE');
    expect(result).toContain('Dana');
    expect(result).toContain('Ovo');
    expect(result).toContain('Pulsa');
    expect(result).toContain('6285789004732');
  });

  test('includes different owner number', () => {
    const result = ind.paymentstore('628123456789');
    expect(result).toContain('628123456789');
  });

  test('contains transfer instructions', () => {
    const result = ind.paymentstore('123');
    expect(result).toContain('Transfer');
    expect(result).toContain('Wa.me/123');
  });
});

describe('diamondFF', () => {
  test('returns Free Fire diamond pricing', () => {
    const result = ind.diamondFF();
    expect(result).toContain('DIAMOND FF');
    expect(result).toContain('VIA ID');
    expect(result).toContain('LEGAL 100%');
  });

  test('contains diamond amounts', () => {
    const result = ind.diamondFF();
    expect(result).toContain('50');
    expect(result).toContain('100');
    expect(result).toContain('2000');
  });

  test('contains pricing info', () => {
    const result = ind.diamondFF();
    expect(result).toContain('Rp');
  });

  test('contains membership options', () => {
    const result = ind.diamondFF();
    expect(result).toContain('Member Mingguan');
    expect(result).toContain('Member Bulanan');
  });
});

describe('hagostore', () => {
  test('returns Hago diamond pricing', () => {
    const result = ind.hagostore();
    expect(result).toContain('DIAMOND HAGO');
    expect(result).toContain('VIA ID');
    expect(result).toContain('LEGAL 100%');
  });

  test('contains diamond amounts and pricing', () => {
    const result = ind.hagostore();
    expect(result).toContain('6');
    expect(result).toContain('1650');
    expect(result).toContain('Rp');
  });
});

describe('chipstore', () => {
  test('returns chip store info', () => {
    const result = ind.chipstore();
    expect(result).toContain('DROP DATA CHIP');
    expect(result).toContain('VIA ID + NICK');
    expect(result).toContain('STOK UNLIMITED');
  });

  test('contains chip denominations', () => {
    const result = ind.chipstore();
    expect(result).toContain('30M');
    expect(result).toContain('10B');
    expect(result).toContain('Koin Emas');
  });
});

describe('diamondML', () => {
  test('returns Mobile Legends diamond pricing', () => {
    const result = ind.diamondML();
    expect(result).toContain('DIAMOND ML');
    expect(result).toContain('VIA ID & SERVER');
    expect(result).toContain('LEGAL 100%');
  });

  test('contains diamond amounts', () => {
    const result = ind.diamondML();
    expect(result).toContain('86');
    expect(result).toContain('9288');
  });

  test('contains starlight membership', () => {
    const result = ind.diamondML();
    expect(result).toContain('Starlight Membership');
    expect(result).toContain('Twilight Pass');
  });
});

describe('garenashell', () => {
  test('returns Garena Shell pricing', () => {
    const result = ind.garenashell();
    expect(result).toContain('GARENA SHELL');
    expect(result).toContain('STOK UNLIMITED');
  });

  test('contains shell amounts', () => {
    const result = ind.garenashell();
    expect(result).toContain('33 SHELL');
    expect(result).toContain('330 SHELL');
  });
});

describe('cbcashstore', () => {
  test('returns Point Blank cash pricing', () => {
    const result = ind.cbcashstore();
    expect(result).toContain('POINT BLANK');
    expect(result).toContain('PB CASH');
  });

  test('contains cash amounts', () => {
    const result = ind.cbcashstore();
    expect(result).toContain('1200');
    expect(result).toContain('60000');
  });
});

describe('codmstore', () => {
  test('returns Call of Duty pricing', () => {
    const result = ind.codmstore();
    expect(result).toContain('CALL OF DUTY');
    expect(result).toContain('CP');
  });

  test('contains CP amounts', () => {
    const result = ind.codmstore();
    expect(result).toContain('31 CP');
    expect(result).toContain('3300 CP');
  });
});

describe('pubgstore', () => {
  test('returns PUBG UC pricing', () => {
    const result = ind.pubgstore();
    expect(result).toContain('UC PUBG');
    expect(result).toContain('STOK UNLIMITED');
  });

  test('contains UC amounts', () => {
    const result = ind.pubgstore();
    expect(result).toContain('53');
    expect(result).toContain('4663');
    expect(result).toContain('Rp');
  });
});

describe('donasi', () => {
  test('returns donation info', () => {
    const result = ind.donasi();
    expect(result).toContain('DONASI');
    expect(result).toContain('PAYMENT BOT');
    expect(result).toContain('DANA');
    expect(result).toContain('OVO');
    expect(result).toContain('PULSA');
  });

  test('contains phone numbers', () => {
    const result = ind.donasi();
    expect(result).toContain('0857-8900-4732');
    expect(result).toContain('0822-7991-5237');
  });
});
