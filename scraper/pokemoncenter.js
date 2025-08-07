const axios = require('axios');
const cheerio = require('cheerio');

async function checkPokemonCenter(url) {
  const res = await axios.get(url);
  const $ = cheerio.load(res.data);
  const title = $('h1.product-name').text().trim();
  const outOfStock = $('div.availability-msg:contains("Sold Out")').length > 0;

  return {
    url,
    title,
    available: !outOfStock
  };
}

module.exports = checkPokemonCenter;