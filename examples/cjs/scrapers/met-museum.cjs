/**
 * Example Scraper: MetMuseumScraper (met-museum)
 * Cara exec:
 *   node examples/cjs/scrapers/met-museum.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("met-museum", envConfig("met-museum"));
  const res = await client.search("436535");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2051 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "met-museum",
    "query": "436535",
    "items": [
      {
        "id": "436535",
        "title": "Wheat Field with Cypresses",
        "url": "https://www.metmuseum.org/art/collection/search/436535",
        "description": "Dutch, Zundert 1853–1890 Auvers-sur-Oise",
        "fields": {
          "seniman": "Vincent van Gogh",
          "tanggalKarya": "1889",
          "medium": "Oil on canvas"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://collectionapi.metmuseum.org/public/collection/v1/objects/436535",
    "fetchedAt": "2026-12-29T10:07:00.331Z",
    "durationMs": 806
  }
}
*/
