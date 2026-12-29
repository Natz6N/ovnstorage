/**
 * Example Scraper: DonghubScraper (donghub)
 * Cara exec:
 *   node examples/cjs/scrapers/donghub.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("donghub", envConfig("donghub"));
  const res = await client.search("battle through the heavens");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5107 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "battle through the heavens",
    "results": [
      {
        "title": "Battle Through the Heavens Movie: Battle of Two Emperors Battle Through the Heavens Movie: Battle of Two Emperors",
        "url": "https://donghive.vip/battle-through-the-heavens-movie-battle-of-two-emperors/",
        "image": "https://donghive.vip/wp-content/uploads/2026/11/BTTH-Movie.jpg",
        "type": "Movie",
        "subtitle": "Upcoming",
        "hot": false
      },
      {
        "title": "Battle Through The Heavens Season 5 Battle Through The Heavens Season 5",
        "url": "https://donghive.vip/battle-through-the-heavens-season-5/",
        "image": "https://donghive.vip/wp-content/uploads/2025/02/BTTH-S5.jpg",
        "type": "ONA",
        "subtitle": "Ongoing",
        "hot": false
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://donghub.vip/?s=battle+through+the+heavens",
    "fetchedAt": "2026-12-29T09:58:55.751Z",
    "durationMs": 2827
  }
}
*/
