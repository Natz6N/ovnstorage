/**
 * Example Scraper: SnackvideoScraper (snackvideo)
 * Cara exec:
 *   node examples/cjs/scrapers/snackvideo.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("snackvideo", envConfig("snackvideo"));
  const res = await client.getSnackVideo("https://s.snackvideo.com/p/sample");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2900 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "title": "",
    "author": "",
    "like": "",
    "comment": "",
    "share": ""
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://s.snackvideo.com/p/sample",
    "fetchedAt": "2026-12-29T09:59:51.917Z",
    "durationMs": 238
  }
}
*/
