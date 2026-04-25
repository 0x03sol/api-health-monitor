import fetch from 'node-fetch';

async function check(url) {
  try {
    const res = await fetch(url);
    console.log(${url} - Status: );
  } catch (err) {
    console.error(${url} - DOWN);
  }
}

check('https://api.github.com');

