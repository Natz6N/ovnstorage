/**
 * Example Scraper: FreesoundScraper (freesound)
 * Cara exec:
 *   node examples/cjs/scrapers/freesound.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("freesound", envConfig("freesound"));
  const res = await client.search("rain");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3755 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "freesound",
    "query": "rain",
    "items": [
      {
        "id": "/people/kijjaz/sounds/856405/",
        "title": "20260531 Raining in Bangkok 01",
        "url": "https://freesound.org/people/kijjaz/sounds/856405/",
        "description": "",
        "fields": {}
      },
      {
        "id": "/people/ilmari_freesound/sounds/585701/",
        "title": "2021-08-15-okm-rain-walk-mokki.wav",
        "url": "https://freesound.org/people/ilmari_freesound/sounds/585701/",
        "description": "",
        "fields": {}
      },
      {
        "id": "/people/WilliamJMeyer/sounds/467181/",
        "title": "FIELD_LA Rain_Park_Water in gutter_01.wav",
        "url": "https://freesound.org/people/WilliamJMeyer/sounds/467181/",
        "description": "",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://freesound.org/search/?q=rain",
    "fetchedAt": "2026-12-29T09:59:01.779Z",
    "durationMs": 1261
  }
}
*/
