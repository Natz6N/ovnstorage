/**
 * Example Scraper: ModAndroidScraper (mod-android)
 * Cara exec:
 *   node examples/cjs/scrapers/mod-android.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mod-android", envConfig("mod-android"));
  const res = await client.android1("minecraft");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4347 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "data": [
      {
        "judul": "Blockman Go",
        "dev": "Blockman GO Studio",
        "rating": "3.8",
        "thumb": "https://an1.com/uploads/posts/2022-04/1650824405_blockman-go.png",
        "link": "https://an1.com/7112-blockman-go.html"
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "minecraft",
    "fetchedAt": "2026-12-29T10:07:04.465Z",
    "durationMs": 2976
  }
}
*/
