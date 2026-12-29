/**
 * Example Scraper: AnimeQuoteScraper (anime-quote)
 * Cara exec:
 *   node examples/cjs/scrapers/anime-quote.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("anime-quote", envConfig("anime-quote"));
  const res = await client.getRandom();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (10840 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "character": "Tanaka",
    "anime": "Tanaka-kun wa Itsumo Kedaruge",
    "episode": "Episode 4",
    "quote": "Kalau kau terlalu bersinar, aku takkan bisa mendekatimu karena kau menyilaukan mataku."
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://otakotaku.com/quote/view/797/terlalu-bersinar",
    "fetchedAt": "2026-12-29T09:58:43.312Z",
    "durationMs": 7585
  }
}
*/
