/**
 * Example Scraper: CheapSharkScraper (cheapshark)
 * Cara exec:
 *   node examples/cjs/scrapers/cheapshark.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("cheapshark", envConfig("cheapshark"));
  const res = await client.search("batman");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3429 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "cheapshark",
    "query": "batman",
    "items": [
      {
        "id": "612",
        "title": "LEGO Batman",
        "url": "https://www.cheapshark.com/redirect?dealID=0f%252B4gT2VVUn4UcmFzPxXnuqoXKAOYoJ5mpFZRWNyohc%253D",
        "description": "",
        "fields": {
          "hargaUSD": "2.49"
        }
      },
      {
        "id": "167613",
        "title": "LEGO Batman 2",
        "url": "https://www.cheapshark.com/redirect?dealID=2XSMlnYtPjLoKI9g2vhZch9deHZ%252BE%252BpL7IoBprkWtgM%253D",
        "description": "",
        "fields": {
          "hargaUSD": "3.39"
        }
      },
      {
        "id": "167910",
        "title": "Batman: Arkham VR",
        "url": "https://www.cheapshark.com/redirect?dealID=duswFlPNu%252B0QtHl5kEcEA%252BVFeNFm2CAuPOkaTx6nS3g%253D",
        "description": "",
        "fields": {
          "hargaUSD": "2.34"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.cheapshark.com/api/1.0/games?title=batman&limit=5",
    "fetchedAt": "2026-12-29T09:58:44.662Z",
    "durationMs": 867
  }
}
*/
