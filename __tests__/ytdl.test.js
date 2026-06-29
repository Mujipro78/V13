const { baseURI, buffer2Stream, stream2Buffer, noop } = require('../lib/ytdl');

describe('baseURI', () => {
  test('creates data URI from buffer with default metatype', () => {
    const buf = Buffer.from('hello');
    const result = baseURI(buf);
    expect(result).toBe(`data:text/plain;base64,${buf.toString('base64')}`);
  });

  test('creates data URI with custom metatype', () => {
    const buf = Buffer.from('test');
    const result = baseURI(buf, 'image/png');
    expect(result).toBe(`data:image/png;base64,${buf.toString('base64')}`);
  });

  test('handles empty buffer', () => {
    const buf = Buffer.from([]);
    const result = baseURI(buf);
    expect(result).toBe('data:text/plain;base64,');
  });

  test('creates valid base64 content', () => {
    const buf = Buffer.from('hello world');
    const result = baseURI(buf, 'text/html');
    const base64Part = result.split(',')[1];
    const decoded = Buffer.from(base64Part, 'base64').toString();
    expect(decoded).toBe('hello world');
  });

  test('default arguments produce valid data URI', () => {
    const result = baseURI();
    expect(result).toBe('data:text/plain;base64,');
  });
});

describe('buffer2Stream', () => {
  test('converts buffer to readable stream', (done) => {
    const buf = Buffer.from('hello stream');
    const stream = buffer2Stream(buf);
    const chunks = [];
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => {
      const result = Buffer.concat(chunks);
      expect(result.toString()).toBe('hello stream');
      done();
    });
  });

  test('stream ends after reading', (done) => {
    const buf = Buffer.from('test');
    const stream = buffer2Stream(buf);
    stream.on('end', () => {
      done();
    });
    stream.resume();
  });

  test('handles empty buffer', (done) => {
    const buf = Buffer.from([]);
    const stream = buffer2Stream(buf);
    const chunks = [];
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => {
      const result = Buffer.concat(chunks);
      expect(result.length).toBe(0);
      done();
    });
  });
});

describe('stream2Buffer', () => {
  test('converts writable stream to buffer', async () => {
    const result = await stream2Buffer((stream) => {
      stream.write(Buffer.from('hello'));
      stream.write(Buffer.from(' world'));
      stream.end();
    });
    expect(result.toString()).toBe('hello world');
  });

  test('handles single write', async () => {
    const result = await stream2Buffer((stream) => {
      stream.write(Buffer.from('single'));
      stream.end();
    });
    expect(result.toString()).toBe('single');
  });

  test('handles empty stream', async () => {
    const result = await stream2Buffer((stream) => {
      stream.end();
    });
    expect(result.length).toBe(0);
  });
});

describe('noop', () => {
  test('is a function', () => {
    expect(typeof noop).toBe('function');
  });

  test('returns undefined', () => {
    expect(noop()).toBeUndefined();
  });
});

describe('ytIdRegex', () => {
  const ytIdRegex = /(?:http(?:s|):\/\/|)(?:(?:www\.|)youtube(?:\-nocookie|)\.com\/(?:watch\?.*(?:|\&)v=|embed\/|v\/)|youtu\.be\/)([-_0-9A-Za-z]{11})/;

  test('matches standard youtube.com watch URL', () => {
    const match = ytIdRegex.exec('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches youtu.be short URL', () => {
    const match = ytIdRegex.exec('https://youtu.be/dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches youtube embed URL', () => {
    const match = ytIdRegex.exec('https://www.youtube.com/embed/dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches http (non-https) URL', () => {
    const match = ytIdRegex.exec('http://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches URL without www', () => {
    const match = ytIdRegex.exec('https://youtube.com/watch?v=dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches youtube-nocookie URL', () => {
    const match = ytIdRegex.exec('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('matches URL with additional query params', () => {
    const match = ytIdRegex.exec('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10s');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('dQw4w9WgXcQ');
  });

  test('does not match invalid URL', () => {
    const match = ytIdRegex.exec('https://example.com/watch?v=abc');
    expect(match).toBeNull();
  });

  test('extracts correct 11-char ID with special chars', () => {
    const match = ytIdRegex.exec('https://youtu.be/abc-_12AB34');
    expect(match).not.toBeNull();
    expect(match[1]).toBe('abc-_12AB34');
  });
});
