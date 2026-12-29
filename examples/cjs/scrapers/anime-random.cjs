/**
 * Example Scraper: AnimeRandomScraper (anime-random)
 * Cara exec:
 *   node examples/cjs/scrapers/anime-random.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("anime-random", envConfig("anime-random"));
  const res = await client.random();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3316 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "character": "miku",
    "imageUrl": "https://i.pinimg.com/736x/c8/51/37/c8513776e11430d2fad512e13f1a4519.jpg"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://raw.githubusercontent.com/KazukoGans/database/main/anime/miku.json",
    "fetchedAt": "2026-12-29T10:06:26.165Z",
    "durationMs": 542
  }
}
*/
