const axios = require('axios')
const cheerio = require('cheerio')

const mediafireDl = async (url) => {
const res = await axios.get(url)
const $ = cheerio.load(res.data)
const link = $('a#downloadButton').attr('href')
if (!link) throw new Error(`mediafireDl: download link not found on page ${url}`)
const size = $('a#downloadButton').text().replace('Download', '').replace('(', '').replace(')', '').replace('\n', '').replace('\n', '').replace('                         ', '')
const seplit = link.split('/')
const nama = seplit[5]
if (!nama) throw new Error(`mediafireDl: could not parse filename from link ${link}`)
const mime = nama.split('.')[1]
return [{ nama, mime, size, link }]
}


module.exports = { mediafireDl }