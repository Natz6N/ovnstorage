/**
 * Example Scraper: SwapiScraper (swapi)
 * Cara exec:
 *   node examples/cjs/scrapers/swapi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("swapi", envConfig("swapi"));
  const res = await client.search("1");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1515 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "swapi",
    "query": "1",
    "items": [
      {
        "id": "https://swapi.info/api/people/1",
        "title": "Luke Skywalker",
        "url": "https://swapi.info/api/people/1",
        "description": "",
        "fields": {
          "tinggiCm": "172",
          "massaKg": "77",
          "tahunLahir": "19BBY"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://swapi.info/api/people/1",
    "fetchedAt": "2026-12-29T10:07:26.801Z",
    "durationMs": 310
  }
}
*/
