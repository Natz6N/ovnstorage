/**
 * Example Scraper: Dnd5eScraper (dnd5e)
 * Cara exec:
 *   node examples/cjs/scrapers/dnd5e.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dnd5e", envConfig("dnd5e"));
  const res = await client.search("fireball");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3104 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "dnd5e",
    "query": "fireball",
    "items": [
      {
        "id": "delayed-blast-fireball",
        "title": "Delayed Blast Fireball",
        "url": "https://www.dnd5eapi.co/api/2014/spells/delayed-blast-fireball",
        "description": "",
        "fields": {
          "level": "7"
        }
      },
      {
        "id": "fireball",
        "title": "Fireball",
        "url": "https://www.dnd5eapi.co/api/2014/spells/fireball",
        "description": "",
        "fields": {
          "level": "3"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.dnd5eapi.co/api/2014/spells?name=fireball",
    "fetchedAt": "2026-12-29T09:58:53.749Z",
    "durationMs": 979
  }
}
*/
