/**
 * Example Scraper: SearchwebtoonScraper (searchwebtoon)
 * Cara exec:
 *   node examples/cjs/scrapers/searchwebtoon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("searchwebtoon", envConfig("searchwebtoon"));
  const res = await client.searchWebtoon("tower of god");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3213 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.webtoons.com/id/search?keyword=tower%20of%20god",
    "fetchedAt": "2026-12-29T09:59:51.354Z",
    "durationMs": 520
  }
}
*/
