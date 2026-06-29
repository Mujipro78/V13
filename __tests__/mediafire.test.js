jest.mock('axios');

const axios = require('axios');
const { mediafireDl } = require('../lib/mediafire');

describe('mediafireDl', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('parses download link, name, size and mime from page', async () => {
    // The code does link.split('/') and uses index [5] for the filename
    // So URL must have exactly 6 segments: [https:, '', domain, seg1, seg2, filename]
    const mockHtml = `
      <html>
      <body>
        <a id="downloadButton" href="https://download.mediafire.com/abc123/def456/testfile.zip">
          Download
          (10.5 MB)
        </a>
      </body>
      </html>
    `;
    axios.get.mockResolvedValue({ data: mockHtml });

    const result = await mediafireDl('https://www.mediafire.com/file/abc123/testfile.zip');

    expect(result).toHaveLength(1);
    expect(result[0].link).toBe('https://download.mediafire.com/abc123/def456/testfile.zip');
    expect(result[0].nama).toBe('testfile.zip');
    expect(result[0].mime).toBe('zip');
  });

  test('extracts correct filename and mime for pdf', async () => {
    const mockHtml = `
      <html>
      <body>
        <a id="downloadButton" href="https://download.mediafire.com/path1/path2/document.pdf">
          Download
          (2.3 MB)
        </a>
      </body>
      </html>
    `;
    axios.get.mockResolvedValue({ data: mockHtml });

    const result = await mediafireDl('https://www.mediafire.com/file/xyz/document.pdf');
    expect(result[0].nama).toBe('document.pdf');
    expect(result[0].mime).toBe('pdf');
  });

  test('calls axios.get with the provided URL', async () => {
    const mockHtml = `
      <html>
      <body>
        <a id="downloadButton" href="https://download.mediafire.com/a/b/file.txt">
          Download
          (1 KB)
        </a>
      </body>
      </html>
    `;
    axios.get.mockResolvedValue({ data: mockHtml });

    const testUrl = 'https://www.mediafire.com/file/test123/file.txt';
    await mediafireDl(testUrl);

    expect(axios.get).toHaveBeenCalledWith(testUrl);
  });

  test('extracts size from button text', async () => {
    const mockHtml = `
      <html>
      <body>
        <a id="downloadButton" href="https://download.mediafire.com/x1/x2/data.csv">
          Download
          (500 KB)
        </a>
      </body>
      </html>
    `;
    axios.get.mockResolvedValue({ data: mockHtml });

    const result = await mediafireDl('https://www.mediafire.com/file/test/data.csv');
    expect(result[0].size).toContain('500 KB');
  });
});
