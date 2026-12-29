/**
 * Example Scraper: OpenFoodFactsScraper (openfoodfacts)
 * Cara exec:
 *   node examples/cjs/scrapers/openfoodfacts.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("openfoodfacts", envConfig("openfoodfacts"));
  const res = await client.search("3017620422003");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2063 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "openfoodfacts",
    "query": "3017620422003",
    "items": [
      {
        "id": "3017620422003",
        "title": "Nutella",
        "url": "https://world.openfoodfacts.org/product/3017620422003",
        "description": "",
        "fields": {
          "merek": "Ferrero, Nutella",
          "nutriScore": "e"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://world.openfoodfacts.org/api/v2/product/3017620422003?fields=product_name,brands,code,nutriscore_grade",
    "fetchedAt": "2026-12-29T10:07:12.952Z",
    "durationMs": 892
  }
}
*/
