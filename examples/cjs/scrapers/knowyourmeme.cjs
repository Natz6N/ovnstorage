/**
 * Example Scraper: KnowYourMemeScraper (knowyourmeme)
 * Cara exec:
 *   node examples/cjs/scrapers/knowyourmeme.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("knowyourmeme", envConfig("knowyourmeme"));
  const res = await client.search("doge");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3779 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "knowyourmeme",
    "query": "doge",
    "items": [
      {
        "id": "/memes/swole-doge-vs-cheems",
        "title": "Swole Doge vs. Cheems",
        "url": "https://knowyourmeme.com/memes/swole-doge-vs-cheems",
        "description": "doge face edited over a buff and muscular body next to regular cheems",
        "fields": {}
      },
      {
        "id": "/memes/swole-doge",
        "title": "Swole Doge",
        "url": "https://knowyourmeme.com/memes/swole-doge",
        "description": "doge head on a buff muscular body",
        "fields": {}
      },
      {
        "id": "/memes/trapped-doge",
        "title": "Trapped Doge",
        "url": "https://knowyourmeme.com/memes/trapped-doge",
        "description": "Trapped Doge",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://knowyourmeme.com/search?q=doge",
    "fetchedAt": "2026-12-29T09:59:19.552Z",
    "durationMs": 1590
  }
}
*/
