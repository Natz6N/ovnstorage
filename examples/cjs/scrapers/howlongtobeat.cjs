/**
 * Example Scraper: HowLongToBeatScraper (howlongtobeat)
 * Cara exec:
 *   node examples/cjs/scrapers/howlongtobeat.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("howlongtobeat", envConfig("howlongtobeat"));
  const res = await client.search("7231");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1891 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "howlongtobeat",
    "query": "7231",
    "items": [
      {
        "id": "7231",
        "title": "Portal 2",
        "url": "https://howlongtobeat.com/game/7231",
        "description": "Portal 2 draws from the award-winning formula of innovative gameplay, story, and music that earned the original Portal over 70 industry accolades and created a cult following. The single-player portion of Portal 2 introduces a cast of dynamic new characters, a... (858 chars)",
        "fields": {
          "mainSeconds": "30891",
          "mainExtraSeconds": "49570",
          "completionistSeconds": "82813",
          "submissions": "8842",
          "platforms": "Linux, Mac, Nintendo Switch, PC, PlayStation 3, Xbox 360"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://howlongtobeat.com/game/7231",
    "fetchedAt": "2026-12-29T10:06:46.569Z",
    "durationMs": 694
  }
}
*/
