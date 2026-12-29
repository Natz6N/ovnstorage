/**
 * Example Scraper: ScrapeThisSiteScraper (scrapethissite)
 * Cara exec:
 *   node examples/cjs/scrapers/scrapethissite.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("scrapethissite", envConfig("scrapethissite"));
  const res = await client.search("indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4520 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "scrapethissite",
    "query": "indonesia",
    "items": [
      {
        "id": "Indonesia",
        "title": "Indonesia",
        "url": "https://www.scrapethissite.com/pages/simple/",
        "description": "Jakarta",
        "fields": {
          "population": "242968342",
          "areaKm2": "1919440"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.scrapethissite.com/pages/simple/",
    "fetchedAt": "2026-12-29T09:59:51.646Z",
    "durationMs": 1814
  }
}
*/
