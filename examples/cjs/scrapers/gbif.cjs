/**
 * Example Scraper: GbifScraper (gbif)
 * Cara exec:
 *   node examples/cjs/scrapers/gbif.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gbif", envConfig("gbif"));
  const res = await client.search("Panthera tigris");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3684 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "gbif",
    "query": "Panthera tigris",
    "items": [
      {
        "id": "104061167",
        "title": "Panthera tigris",
        "url": "https://www.gbif.org/species/104061167",
        "description": "",
        "fields": {
          "kingdom": "Metazoa",
          "famili": "Felidae",
          "peringkat": "SPECIES"
        }
      },
      {
        "id": "335915461",
        "title": "Panthera tigris",
        "url": "https://www.gbif.org/species/335915461",
        "description": "",
        "fields": {
          "kingdom": "Animalia",
          "famili": "Felidae",
          "peringkat": "SPECIES"
        }
      },
      {
        "id": "5219416",
        "title": "Panthera tigris (Linnaeus, 1758)",
        "url": "https://www.gbif.org/species/5219416",
        "description": "",
        "fields": {
          "kingdom": "Animalia",
          "famili": "Felidae",
          "peringkat": "SPECIES"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.gbif.org/v1/species/search?q=Panthera%20tigris&limit=5",
    "fetchedAt": "2026-12-29T09:59:04.385Z",
    "durationMs": 1341
  }
}
*/
