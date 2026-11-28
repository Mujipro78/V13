const fetch = require('node-fetch');

jest.mock('node-fetch', () => jest.fn());

let fetcher;

beforeEach(() => {
  jest.clearAllMocks();
  jest.resetModules();
  jest.mock('node-fetch', () => jest.fn());
  fetcher = require('../lib/fetcher');
});

describe('fetchJson', () => {
  test('fetches and parses JSON response', async () => {
    const mockData = { status: 'ok', data: [1, 2, 3] };
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      json: () => Promise.resolve(mockData)
    });

    const result = await fetcher.fetchJson('https://api.example.com/data');
    expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/data', undefined);
    expect(result).toEqual(mockData);
  });

  test('passes options to fetch', async () => {
    const mockData = { result: 'success' };
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    };
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      json: () => Promise.resolve(mockData)
    });

    const result = await fetcher.fetchJson('https://api.example.com/post', options);
    expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/post', options);
    expect(result).toEqual(mockData);
  });

  test('rejects on fetch error', async () => {
    const fetchMock = require('node-fetch');
    fetchMock.mockRejectedValue(new Error('Network error'));

    await expect(fetcher.fetchJson('https://api.example.com/fail'))
      .rejects.toThrow('Network error');
  });

  test('rejects on JSON parse error', async () => {
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      json: () => Promise.reject(new Error('Invalid JSON'))
    });

    await expect(fetcher.fetchJson('https://api.example.com/bad'))
      .rejects.toThrow('Invalid JSON');
  });
});

describe('fetchText', () => {
  test('fetches and returns text response', async () => {
    const mockText = '<html><body>Hello</body></html>';
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      text: () => Promise.resolve(mockText)
    });

    const result = await fetcher.fetchText('https://example.com');
    expect(fetchMock).toHaveBeenCalledWith('https://example.com', undefined);
    expect(result).toBe(mockText);
  });

  test('passes options to fetch', async () => {
    const options = { headers: { Accept: 'text/plain' } };
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      text: () => Promise.resolve('plain text')
    });

    const result = await fetcher.fetchText('https://example.com/text', options);
    expect(fetchMock).toHaveBeenCalledWith('https://example.com/text', options);
    expect(result).toBe('plain text');
  });

  test('rejects on fetch error', async () => {
    const fetchMock = require('node-fetch');
    fetchMock.mockRejectedValue(new Error('Connection refused'));

    await expect(fetcher.fetchText('https://example.com/fail'))
      .rejects.toThrow('Connection refused');
  });
});

describe('getBase64', () => {
  test('returns base64 data URI from URL', async () => {
    const mockBuffer = Buffer.from('fake image data');
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      ok: true,
      headers: { get: (name) => name === 'content-type' ? 'image/jpeg' : null },
      buffer: () => Promise.resolve(mockBuffer)
    });

    const result = await fetcher.getBase64('https://example.com/image.jpg');
    expect(result).toBe(`data:image/jpeg;base64,${mockBuffer.toString('base64')}`);
  });

  test('throws on non-ok response', async () => {
    const fetchMock = require('node-fetch');
    fetchMock.mockResolvedValue({
      ok: false,
      statusText: 'Not Found'
    });

    await expect(fetcher.getBase64('https://example.com/missing.jpg'))
      .rejects.toThrow('unexpected response Not Found');
  });
});
