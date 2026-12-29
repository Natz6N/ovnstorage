/**
 * Example Scraper: DatamuseScraper (datamuse)
 * Cara exec:
 *   node examples/cjs/scrapers/datamuse.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("datamuse", envConfig("datamuse"));
  const res = await client.search("ocean");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2857 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "datamuse",
    "query": "ocean",
    "items": [
      {
        "id": "sea",
        "title": "sea",
        "url": "https://www.datamuse.com/api/",
        "description": "",
        "fields": {
          "skor": "51426"
        }
      },
      {
        "id": "high seas",
        "title": "high seas",
        "url": "https://www.datamuse.com/api/",
        "description": "",
        "fields": {
          "skor": "51425"
        }
      },
      {
        "id": "main",
        "title": "main",
        "url": "https://www.datamuse.com/api/",
        "description": "",
        "fields": {
          "skor": "51424"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.datamuse.com/words?ml=ocean&max=5",
    "fetchedAt": "2026-12-29T09:58:49.857Z",
    "durationMs": 277
  }
}
*/
