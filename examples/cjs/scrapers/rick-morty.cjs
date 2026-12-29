/**
 * Example Scraper: RickMortyScraper (rick-morty)
 * Cara exec:
 *   node examples/cjs/scrapers/rick-morty.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("rick-morty", envConfig("rick-morty"));
  const res = await client.search("rick");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4021 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "rick-morty",
    "query": "rick",
    "items": [
      {
        "id": "1",
        "title": "Rick Sanchez",
        "url": "https://rickandmortyapi.com/api/character/1",
        "description": "",
        "fields": {
          "spesies": "Human",
          "status": "Alive",
          "asal": "Earth (C-137)"
        }
      },
      {
        "id": "8",
        "title": "Adjudicator Rick",
        "url": "https://rickandmortyapi.com/api/character/8",
        "description": "",
        "fields": {
          "spesies": "Human",
          "status": "Dead",
          "asal": "unknown"
        }
      },
      {
        "id": "15",
        "title": "Alien Rick",
        "url": "https://rickandmortyapi.com/api/character/15",
        "description": "",
        "fields": {
          "spesies": "Alien",
          "status": "unknown",
          "asal": "unknown"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://rickandmortyapi.com/api/character/?name=rick",
    "fetchedAt": "2026-12-29T09:59:47.089Z",
    "durationMs": 400
  }
}
*/
