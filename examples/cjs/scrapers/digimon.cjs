/**
 * Example Scraper: DigimonScraper (digimon)
 * Cara exec:
 *   node examples/cjs/scrapers/digimon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("digimon", envConfig("digimon"));
  const res = await client.search("agumon");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3069 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "digimon",
    "query": "agumon",
    "items": [
      {
        "id": "1",
        "title": "Agumon",
        "url": "https://digi-api.com/api/v1/digimon/1",
        "description": "",
        "fields": {}
      },
      {
        "id": "263",
        "title": "Agumon (Black)",
        "url": "https://digi-api.com/api/v1/digimon/263",
        "description": "",
        "fields": {}
      },
      {
        "id": "634",
        "title": "Agumon (X-Antibody)",
        "url": "https://digi-api.com/api/v1/digimon/634",
        "description": "",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://digi-api.com/api/v1/digimon?name=agumon&pageSize=5",
    "fetchedAt": "2026-12-29T09:58:53.268Z",
    "durationMs": 789
  }
}
*/
