const fetch = require('node-fetch')
const fs = require('fs')

exports.getBase64 = getBase64 = async (url) => {
    const response = await fetch(url, { headers: { 'User-Agent': 'okhttp/4.5.0' } });
    if (!response.ok) throw new Error(`unexpected response ${response.statusText}`);
    const buffer = await response.buffer();
    if (!buffer || buffer.length === 0) throw new Error('received empty buffer');
    const videoBase64 = `data:${response.headers.get('content-type')};base64,` + buffer.toString('base64');
    return videoBase64;
};

exports.getBuffer = getBuffer = async (url) => {
	const res = await fetch(url, {headers: { 'User-Agent': 'okhttp/4.5.0'}, method: 'GET' })
	if (!res.ok) {
		const errFallback = fs.readFileSync('./src/emror.jpg')
		console.error(`getBuffer: fetch failed with status ${res.status} for ${url}, returning error image`)
		return { type: 'image/jpeg', result: errFallback }
	}
	const buff = await res.buffer()
	if (!buff || buff.length === 0) {
		throw new Error(`getBuffer: received empty buffer from ${url}`)
	}
	return { type: res.headers.get('content-type'), result: buff }
}

exports.fetchJson = fetchJson = async (url, options) => {
    const response = await fetch(url, options)
    if (!response.ok) throw new Error(`fetchJson: HTTP ${response.status} for ${url}`)
    return response.json()
}


exports.fetchText = fetchText = async (url, options) => {
    const response = await fetch(url, options)
    if (!response.ok) throw new Error(`fetchText: HTTP ${response.status} for ${url}`)
    return response.text()
}

//exports.getBase64 = getBase64;
