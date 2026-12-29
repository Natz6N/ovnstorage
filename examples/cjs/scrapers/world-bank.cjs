/**
 * Example Scraper: WorldBankScraper (world-bank)
 * Cara exec:
 *   node examples/cjs/scrapers/world-bank.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("world-bank", envConfig("world-bank"));
  const res = await client.searchCountries("Indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4066 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "pagination": {
      "page": 1,
      "pages": 6,
      "perPage": 50,
      "total": 296
    },
    "items": []
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.worldbank.org/v2/country?format=json&page=1&per_page=50",
    "fetchedAt": "2026-12-29T10:00:13.538Z",
    "durationMs": 1222
  }
}
*/
