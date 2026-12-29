/**
 * Example Scraper: HexScraper (hex)
 * Cara exec:
 *   node examples/cjs/scrapers/hex.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hex", envConfig("hex"));
  const res = await client.search("phoenix");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4515 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "hex",
    "query": "phoenix",
    "items": [
      {
        "id": "phoenix",
        "title": "phoenix",
        "url": "https://hex.pm/packages/phoenix",
        "description": "Peace of mind from prototype to production",
        "fields": {
          "versi": "1.8.19",
          "unduhan": "164679645"
        }
      },
      {
        "id": "phoenix_pubsub",
        "title": "phoenix_pubsub",
        "url": "https://hex.pm/packages/phoenix_pubsub",
        "description": "Distributed PubSub and Presence platform",
        "fields": {
          "versi": "2.4.1",
          "unduhan": "146538861"
        }
      },
      {
        "id": "phoenix_html",
        "title": "phoenix_html",
        "url": "https://hex.pm/packages/phoenix_html",
        "description": "Phoenix view functions for working with HTML templates",
        "fields": {
          "versi": "4.4.0",
          "unduhan": "96806316"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://hex.pm/api/packages?search=phoenix&sort=downloads",
    "fetchedAt": "2026-12-29T09:59:10.538Z",
    "durationMs": 1782
  }
}
*/
