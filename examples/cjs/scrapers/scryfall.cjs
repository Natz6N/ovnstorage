/**
 * Example Scraper: ScryfallScraper (scryfall)
 * Cara exec:
 *   node examples/cjs/scrapers/scryfall.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("scryfall", envConfig("scryfall"));
  const res = await client.search("black lotus");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3397 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "scryfall",
    "query": "black lotus",
    "items": [
      {
        "id": "4c85d097-e87b-41ee-93c6-0e54ec41b174",
        "title": "Blacker Lotus",
        "url": "https://scryfall.com/card/ugl/70/blacker-lotus?utm_source=api",
        "description": "{T}: Tear this artifact into pieces. Add four mana of any one color. Remove the pieces from the game.",
        "fields": {
          "tipe": "Artifact",
          "mana": "{0}"
        }
      },
      {
        "id": "bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd",
        "title": "Black Lotus",
        "url": "https://scryfall.com/card/vma/4/black-lotus?utm_source=api",
        "description": "{T}, Sacrifice this artifact: Add three mana of any one color.",
        "fields": {
          "tipe": "Artifact",
          "mana": "{0}"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.scryfall.com/cards/search?q=black%20lotus",
    "fetchedAt": "2026-12-29T09:59:51.021Z",
    "durationMs": 666
  }
}
*/
