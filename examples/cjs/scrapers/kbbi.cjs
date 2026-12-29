/**
 * Example Scraper: KbbiScraper (kbbi)
 * Cara exec:
 *   node examples/cjs/scrapers/kbbi.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("kbbi", envConfig("kbbi"));
  const res = await client.search("rumah");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2830 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "kbbi",
    "query": "rumah",
    "items": [
      {
        "id": "rumah:1",
        "title": "ru.mah",
        "url": "https://kbbi.kemendikdasmen.go.id/entri/rumah",
        "description": "bangunan untuk tempat tinggal",
        "fields": {
          "category": "Nomina: kata benda"
        }
      },
      {
        "id": "rumah:2",
        "title": "ru.mah",
        "url": "https://kbbi.kemendikdasmen.go.id/entri/rumah",
        "description": "bangunan pada umumnya (seperti gedung)",
        "fields": {
          "category": "Nomina: kata benda"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://kbbi.kemendikdasmen.go.id/entri/rumah",
    "fetchedAt": "2026-12-29T09:59:18.322Z",
    "durationMs": 675
  }
}
*/
