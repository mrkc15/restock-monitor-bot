const axios = require('axios');
const cheerio = require('cheerio');

async function checkWalmart(url) {
  const res = await axios.get(url);
  const $ = cheerio.load(res.data);
  const title = $('h1').text().trim();
  const isAvailable = !$("button:contains('Out of stock')").length;

  return {
    url,
    title,
    available: isAvailable
  };
}

module.exports = checkWalmart;