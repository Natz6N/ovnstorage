/**
 * Example Scraper: ImgflipScraper (imgflip)
 * Cara exec:
 *   node examples/cjs/scrapers/imgflip.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("imgflip", envConfig("imgflip"));
  const res = await client.getMemes();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3665 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "id": "181913649",
      "name": "Drake Hotline Bling",
      "url": "https://i.imgflip.com/30b1gx.jpg",
      "width": 1200,
      "height": 1200,
      "boxCount": 2
    },
    {
      "id": "87743020",
      "name": "Two Buttons",
      "url": "https://i.imgflip.com/1g8my4.jpg",
      "width": 600,
      "height": 908,
      "boxCount": 3
    },
    {
      "id": "112126428",
      "name": "Distracted Boyfriend",
      "url": "https://i.imgflip.com/1ur9b0.jpg",
      "width": 1200,
      "height": 800,
      "boxCount": 3
    },
    "... (+97 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.imgflip.com/get_memes",
    "fetchedAt": "2026-12-29T09:59:14.205Z",
    "durationMs": 1058
  }
}
*/
