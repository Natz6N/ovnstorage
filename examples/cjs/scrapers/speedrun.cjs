/**
 * Example Scraper: SpeedrunScraper (speedrun)
 * Cara exec:
 *   node examples/cjs/scrapers/speedrun.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("speedrun", envConfig("speedrun"));
  const res = await client.search("mario");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3583 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "speedrun",
    "query": "mario",
    "items": [
      {
        "id": "4d74xld7",
        "title": "Cat Mario",
        "url": "https://www.speedrun.com/cm",
        "description": "cm",
        "fields": {
          "released": "2007"
        }
      },
      {
        "id": "pdvqek6w",
        "title": "MARIO",
        "url": "https://www.speedrun.com/mario_smw",
        "description": "mario_smw",
        "fields": {
          "released": "2014"
        }
      },
      {
        "id": "4d7nrxn6",
        "title": "Mario.exe",
        "url": "https://www.speedrun.com/mario_exe",
        "description": "mario_exe",
        "fields": {
          "released": "2019"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.speedrun.com/api/v1/games?name=mario&max=5",
    "fetchedAt": "2026-12-29T09:59:54.139Z",
    "durationMs": 802
  }
}
*/
