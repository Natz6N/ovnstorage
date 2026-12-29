/**
 * Example Scraper: DragonballScraper (dragonball)
 * Cara exec:
 *   node examples/cjs/scrapers/dragonball.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dragonball", envConfig("dragonball"));
  const res = await client.search("goku");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3068 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "dragonball",
    "query": "goku",
    "items": [
      {
        "id": "1",
        "title": "Goku",
        "url": "https://dragonball-api.com/api/characters/1",
        "description": "El protagonista de la serie, conocido por su gran poder y personalidad amigable. Originalmente enviado a la Tierra como un infante volador con la misión de conquistarla. Sin embargo, el caer por un barranco le proporcionó un brutal golpe que si bien casi lo ma... (978 chars)",
        "fields": {
          "ras": "Saiyan",
          "ki": "60.000.000",
          "afiliasi": "Z Fighter"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://dragonball-api.com/api/characters?name=goku",
    "fetchedAt": "2026-12-29T09:58:55.691Z",
    "durationMs": 938
  }
}
*/
