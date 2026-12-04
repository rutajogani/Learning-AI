import axios from 'axios';
import * as cheerio from 'cheerio';

async function scapeWebpage(url = '') {
  //load webpage
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);

  const pageHead = $('head').html();
  const pageBody = $('body').html();

  const internalLink = []
  
  $('a').each((_, el) => {
    const link = $(el).attr('href');
    console.log(link);
  });
}

scapeWebpage('https://piyushgarg.dev')