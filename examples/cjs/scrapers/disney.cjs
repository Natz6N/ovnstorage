/**
 * Example Scraper: DisneyScraper (disney)
 * Cara exec:
 *   node examples/cjs/scrapers/disney.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("disney", envConfig("disney"));
  const res = await client.search("mickey");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3642 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "disney",
    "query": "mickey",
    "items": [
      {
        "id": "8484",
        "title": "Forest Animals (Mickey, Donald, Goofy: The Three Musketeers)",
        "url": "https://api.disneyapi.dev/characters/8484",
        "description": "",
        "fields": {
          "film": "Mickey, Donald, Goofy: The Three Musketeers"
        }
      },
      {
        "id": "3942",
        "title": "Lion (Mickey Mouse Works)",
        "url": "https://api.disneyapi.dev/characters/3942",
        "description": "",
        "fields": {
          "serial": "Mickey Mouse Works"
        }
      },
      {
        "id": "9085",
        "title": "Martian Mickey",
        "url": "https://api.disneyapi.dev/characters/9085",
        "description": "",
        "fields": {
          "serial": "Mickey Mouse Clubhouse, Mickey Mouse Funhouse"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.disneyapi.dev/character?name=mickey",
    "fetchedAt": "2026-12-29T09:58:54.014Z",
    "durationMs": 1359
  }
}
*/
