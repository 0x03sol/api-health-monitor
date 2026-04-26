import fetch from 'node-fetch';
import fs from 'fs';

const urls = JSON.parse(fs.readFileSync('endpoints.json', 'utf8'));

async function check(url) {
  try {
    const start = Date.now();
    const res = await fetch(url);
    const time = Date.now() - start;
    console.log([]  -  (ms));
  } catch (err) {
    console.error([]  - ❌ DOWN);
  }
}

console.log('Starting endpoint checks...');
urls.forEach(check);

