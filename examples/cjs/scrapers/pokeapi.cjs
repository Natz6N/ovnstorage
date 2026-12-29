/**
 * Example Scraper: PokeApiScraper (pokeapi)
 * Cara exec:
 *   node examples/cjs/scrapers/pokeapi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pokeapi", envConfig("pokeapi"));
  const res = await client.search("pikachu");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2610 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "pokeapi",
    "query": "pikachu",
    "items": [
      {
        "id": "25",
        "title": "pikachu",
        "url": "https://pokeapi.co/api/v2/pokemon/25",
        "description": "",
        "fields": {
          "tinggiDesimeter": "4",
          "beratHektogram": "60",
          "tipe": "electric",
          "kemampuan": "static, lightning-rod"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://pokeapi.co/api/v2/pokemon/pikachu",
    "fetchedAt": "2026-12-29T09:59:39.211Z",
    "durationMs": 298
  }
}
*/
