/**
 * Example Scraper: NariyumeScraper (nariyume)
 * Cara exec:
 *   node examples/cjs/scrapers/nariyume.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nariyume", envConfig("nariyume"));
  const res = await client.getCharacters();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1660 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "characters": [
      {
        "id": "Nari",
        "name": "Nari",
        "voice": {
          "voice": "nari_eng",
          "speed": 1.1,
          "pitchCents": 350
        },
        "charsPerSecond": 19.1
      },
      {
        "id": "Yume",
        "name": "Yume",
        "voice": {
          "voice": "yume_eng",
          "speed": 1.2,
          "pitchCents": 500
        },
        "charsPerSecond": 21
      }
    ],
    "chatRungs": 6,
    "visionRungs": 3
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://nariyume.com",
    "fetchedAt": "2026-12-29T10:07:06.124Z",
    "durationMs": 387
  }
}
*/
