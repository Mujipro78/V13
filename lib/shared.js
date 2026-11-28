const axios = require('axios')

/**
 * Fetch a URL and return its response as a Buffer (arraybuffer).
 */
const getBuffer = async (url, options) => {
	try {
		options ? options : {}
		const res = await axios({
			method: "get",
			url,
			headers: {
				'DNT': 1,
				'Upgrade-Insecure-Request': 1
			},
			...options,
			responseType: 'arraybuffer'
		})
		return res.data
	} catch (e) {
		console.log(`Error : ${e}`)
	}
}

/**
 * Extract admin JIDs from a list of group participants.
 */
const getGroupAdmins = (participants) => {
	admins = []
	for (let i of participants) {
		i.isAdmin ? admins.push(i.jid) : ''
	}
	return admins
}

/**
 * Generate a random filename with the given extension.
 */
const getRandom = (ext) => {
	return `${Math.floor(Math.random() * 10000)}${ext}`
}

/**
 * Common HTTP headers reused across scraper/downloader modules.
 */
const COMMON_HEADERS = {
	"accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
	"accept-language": "en-US,en;q=0.9,id;q=0.8",
	"cache-control": "max-age=0",
	"sec-ch-ua": "\" Not A;Brand\";v=\"99\", \"Chromium\";v=\"90\", \"Google Chrome\";v=\"90\""
}

/**
 * Standard store disclaimer appended to game store listings.
 */
const STORE_DISCLAIMER = `Note : 
• Harga sewaktu waktu berubah
• Pastikan ID Sudah benar
• Pemesanan lebih tinggal x kan saja
• Kesalahan Pengirim data tidak ada reff`

module.exports = {
	getBuffer,
	getGroupAdmins,
	getRandom,
	COMMON_HEADERS,
	STORE_DISCLAIMER
}
