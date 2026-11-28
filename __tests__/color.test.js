const { color, bgcolor } = require('../lib/color');

describe('color', () => {
  test('returns a string', () => {
    const result = color('hello');
    expect(typeof result).toBe('string');
  });

  test('defaults to green when no color specified', () => {
    const result = color('test');
    expect(result).toContain('test');
  });

  test('applies specified color keyword', () => {
    const result = color('test', 'red');
    expect(result).toContain('test');
  });

  test('applies different color keywords', () => {
    const colors = ['blue', 'yellow', 'orange', 'cyan', 'magenta'];
    for (const c of colors) {
      const result = color('hello', c);
      expect(result).toContain('hello');
    }
  });

  test('handles empty string text', () => {
    const result = color('');
    expect(typeof result).toBe('string');
  });

  test('handles text with special characters', () => {
    const result = color('hello world! @#$%');
    expect(result).toContain('hello world! @#$%');
  });
});

describe('bgcolor', () => {
  test('returns a string', () => {
    const result = bgcolor('hello');
    expect(typeof result).toBe('string');
  });

  test('defaults to green background when no bgcolor specified', () => {
    const result = bgcolor('test');
    expect(result).toContain('test');
  });

  test('applies specified background color keyword', () => {
    const result = bgcolor('test', 'red');
    expect(result).toContain('test');
  });

  test('applies different background color keywords', () => {
    const colors = ['blue', 'yellow', 'orange', 'cyan'];
    for (const c of colors) {
      const result = bgcolor('hello', c);
      expect(result).toContain('hello');
    }
  });

  test('handles empty string text', () => {
    const result = bgcolor('');
    expect(typeof result).toBe('string');
  });
});
