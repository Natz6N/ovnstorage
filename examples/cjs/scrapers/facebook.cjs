/**
 * Example Scraper: FacebookScraper (facebook)
 * Cara exec:
 *   node examples/cjs/scrapers/facebook.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("facebook", envConfig("facebook"));
  const res = await client.getUserProfile("zuck");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3322 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "name": "Kesalahan",
    "username": "zuck",
    "profileUrl": "https://mbasic.facebook.com/zuck"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://mbasic.facebook.com/zuck",
    "fetchedAt": "2026-12-29T10:06:42.543Z",
    "durationMs": 1758
  }
}
*/
