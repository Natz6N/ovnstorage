/**
 * Example Scraper: GameBananaScraper (gamebanana)
 * Cara exec:
 *   node examples/cjs/scrapers/gamebanana.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gamebanana", envConfig("gamebanana"));
  const res = await client.search("sonic");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3023 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "gamebanana",
    "query": "sonic",
    "items": [
      {
        "id": "229269",
        "title": "Sonic the Hedgehog",
        "url": "https://gamebanana.com/mods/229269",
        "description": "Puyo Puyo VS 2",
        "fields": {
          "category": "Skins",
          "likes": "3"
        }
      },
      {
        "id": "304989",
        "title": "Unleashed Style Physics",
        "url": "https://gamebanana.com/mods/304989",
        "description": "Sonic Generations (2011)",
        "fields": {
          "category": "Other/Misc",
          "likes": "36"
        }
      },
      {
        "id": "455719",
        "title": "Metal Mania Madness [DEMO]",
        "url": "https://gamebanana.com/mods/455719",
        "description": "Friday Night Funkin'",
        "fields": {
          "category": "Executables",
          "likes": "66"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://gamebanana.com/apiv11/Util/Search/Results?_sSearchString=sonic&_sModelName=Mod",
    "fetchedAt": "2026-12-29T09:59:03.047Z",
    "durationMs": 620
  }
}
*/
