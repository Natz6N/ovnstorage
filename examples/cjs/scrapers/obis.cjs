/**
 * Example Scraper: ObisScraper (obis)
 * Cara exec:
 *   node examples/cjs/scrapers/obis.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("obis", envConfig("obis"));
  const res = await client.search("Delphinus");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3838 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "obis",
    "query": "Delphinus",
    "items": [
      {
        "id": "383314",
        "title": "Delphinusideae",
        "url": "https://obis.org/taxon/383314",
        "description": "Lesson, 1842",
        "fields": {
          "peringkat": "Family",
          "famili": "Delphinusideae"
        }
      },
      {
        "id": "383421",
        "title": "Delphinus (Delphis)",
        "url": "https://obis.org/taxon/383421",
        "description": "Gray, 1864",
        "fields": {
          "peringkat": "Subgenus",
          "famili": "Delphinidae"
        }
      },
      {
        "id": "137015",
        "title": "Delphinus",
        "url": "https://obis.org/taxon/137015",
        "description": "Linnaeus, 1758",
        "fields": {
          "peringkat": "Genus",
          "famili": "Delphinidae"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.obis.org/v3/taxon/complete/Delphinus",
    "fetchedAt": "2026-12-29T09:59:31.305Z",
    "durationMs": 2068
  }
}
*/
