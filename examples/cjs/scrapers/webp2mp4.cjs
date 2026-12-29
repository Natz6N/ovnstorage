/**
 * Example Scraper: Webp2Mp4Scraper (webp2mp4)
 * Cara exec:
 *   node examples/cjs/scrapers/webp2mp4.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("webp2mp4", envConfig("webp2mp4"));
  const res = await client.toPng(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6430 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "url": "https://s1.ezgif.com/tmp/ezgif-1e5b5b74d75f68d7.png"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://ezgif.com/webp-to-png/ezgif-154d8b047e7fae5b.jpg",
    "fetchedAt": "2026-12-29T10:00:14.600Z",
    "durationMs": 3421
  }
}
*/
