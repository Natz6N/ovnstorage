/**
 * Example Scraper: OpenGameArtScraper (opengameart)
 * Cara exec:
 *   node examples/cjs/scrapers/opengameart.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("opengameart", envConfig("opengameart"));
  const res = await client.search("sword");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5289 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "opengameart",
    "query": "sword",
    "items": [
      {
        "id": "/content/sword-0",
        "title": "Sword",
        "url": "https://opengameart.org/content/sword-0",
        "description": "",
        "fields": {}
      },
      {
        "id": "/content/32x-sword-icon",
        "title": "32x sword icon",
        "url": "https://opengameart.org/content/32x-sword-icon",
        "description": "",
        "fields": {}
      },
      {
        "id": "/content/lpc-short-sword",
        "title": "[LPC] Short Sword",
        "url": "https://opengameart.org/content/lpc-short-sword",
        "description": "",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://opengameart.org/art-search-advanced?keys=sword&field_art_type_tid%5B%5D=9",
    "fetchedAt": "2026-12-29T09:59:36.588Z",
    "durationMs": 3504
  }
}
*/
