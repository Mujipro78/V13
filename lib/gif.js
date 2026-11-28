const cheerio = require('cheerio');
const FormData = require('form-data')
const axios = require('axios');
const { default: Axios } = require('axios');
const { exec } = require('child_process');
const fs = require('fs');

async function webp2gifFile(path) {
     const bodyForm = new FormData()
     bodyForm.append('new-image-url', '')
     bodyForm.append('new-image', fs.createReadStream(path))
     const { data } = await Axios({
          method: 'post',
          url: 'https://s6.ezgif.com/webp-to-mp4',
          data: bodyForm,
          headers: {
               'Content-Type': `multipart/form-data; boundary=${bodyForm._boundary}`
          }
     })
     const $ = cheerio.load(data)
     const file = $('input[name="file"]').attr('value')
     const token = $('input[name="token"]').attr('value')
     if (!file || !token) throw new Error('webp2gifFile: failed to parse upload response from ezgif')
     const bodyFormThen = new FormData()
     bodyFormThen.append('file', file)
     bodyFormThen.append('token', token)
     bodyFormThen.append('convert', file)
     const { data: convertData } = await Axios({
          method: 'post',
          url: 'https://ezgif.com/webp-to-mp4/' + file,
          data: bodyFormThen,
          headers: {
               'Content-Type': `multipart/form-data; boundary=${bodyFormThen._boundary}`
          }
     })
     const $c = cheerio.load(convertData)
     const src = $c('div#output > p.outfile > video > source').attr('src')
     if (!src) throw new Error('webp2gifFile: conversion result not found in ezgif response')
     return {
          status: true,
          message: "Created By MRHRTZ",
          result: 'https:' + src
     }
}

async function igDownloader(Link) {
	const Form = {
		url: Link,
		submit: ""
	}
	const res = await axios(`https://downloadgram.org/`, {
		method: "POST",
		data:  new URLSearchParams(Object.entries(Form)),
		headers: {
			"accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
			"accept-language": "en-US,en;q=0.9,id;q=0.8",
			"cache-control": "max-age=0",
			"content-type": "application/x-www-form-urlencoded",
			"sec-ch-ua": "\" Not A;Brand\";v=\"99\", \"Chromium\";v=\"90\", \"Google Chrome\";v=\"90\"",
			"cookie": "_ga=GA1.2.1695343126.1621491858; _gid=GA1.2.28178724.1621491859; __gads=ID=8f9d3ef930e9a07b-2258e672bec80081:T=1621491859:RT=1621491859:S=ALNI_MbqLxhztDiYZttJFX2SkvYei6uGOw; __atuvc=3%7C20; __atuvs=60a6eb107a17dd75000; __atssc=google%3B2; _gat_gtag_UA_142480840_1=1"
		},
		referrerPolicy: "strict-origin-when-cross-origin",
	})
	const $ = cheerio.load(res.data)
	const dlUrl = $('#downloadBox').find('a').attr('href');
	if (!dlUrl) throw new Error('igDownloader: download link not found on downloadgram page')

	const respon = await axios(Link, {
		method: "GET",
		data: null,
		headers: {
			"accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
			"accept-language": "en-US,en;q=0.9,id;q=0.8",
			"cache-control": "max-age=0",
			"sec-ch-ua": "\" Not A;Brand\";v=\"99\", \"Chromium\";v=\"90\", \"Google Chrome\";v=\"90\"",
			"cookie": "ig_did=08A3C465-7D43-4D8A-806A-88F98384E63B; ig_nrcb=1; mid=X_ipMwALAAFgQ7AftbrkhIDIdXJ8; fbm_124024574287414=base_domain=.instagram.com; shbid=17905; ds_user_id=14221286336; csrftoken=fXHAj5U3mcJihQEyVXfyCzcg46lHx7QD; sessionid=14221286336%3A5n4czHpQ0GRzlq%3A28; shbts=1621491639.7673564; rur=FTW"
		},
		referrerPolicy: "strict-origin-when-cross-origin"
	})
	const ch = cheerio.load(respon.data)
	const title = ch('title').text().trim()
	return {
		status: true,
		result: {
			link: dlUrl,
			desc: title
		}
	}
}

async function TiktokDownloader(Url) {
	const respon = await axios.request({
		url: "https://ttdownloader.com/",
		method: "GET",
		headers: {
			"accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
			"accept-language": "en-US,en;q=0.9,id;q=0.8",
			"user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/67.0.3396.99 Safari/537.36",
			"cookie": "_ga=GA1.2.1240046717.1620835673; PHPSESSID=i14curq5t8omcljj1hlle52762; popCookie=1; _gid=GA1.2.1936694796.1623913934"
		}
	})
	const $ = cheerio.load(respon.data)
	const token = $('#token').attr('value')
	if (!token) throw new Error('TiktokDownloader: failed to extract token from ttdownloader page')

	const res = await axios({
		url: "https://ttdownloader.com/req/",
		method: "POST",
		data: new URLSearchParams(Object.entries({url: Url, format: "", token: token})),
		headers: {
			"accept": "*/*",
			"accept-language": "en-US,en;q=0.9,id;q=0.8",
			"content-type": "application/x-www-form-urlencoded; charset=UTF-8",
			"user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/67.0.3396.99 Safari/537.36",
			"cookie": "_ga=GA1.2.1240046717.1620835673; PHPSESSID=i14curq5t8omcljj1hlle52762; popCookie=1; _gid=GA1.2.1936694796.1623913934"
		}
	})
	const ch = cheerio.load(res.data)
	return {
		status: res.status,
		result: {
			nowatermark: ch('#results-list > div:nth-child(2)').find('div.download > a').attr('href'),
			watermark: ch('#results-list > div:nth-child(3)').find('div.download > a').attr('href'),
			audio: ch('#results-list > div:nth-child(4)').find(' div.download > a').attr('href')
		}
	}
}

exports.TiktokDownloader = TiktokDownloader
exports.igDownloader = igDownloader
exports.webp2gifFile = webp2gifFile