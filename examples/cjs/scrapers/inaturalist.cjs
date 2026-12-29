/**
 * Example Scraper: INaturalistScraper (inaturalist)
 * Cara exec:
 *   node examples/cjs/scrapers/inaturalist.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("inaturalist", envConfig("inaturalist"));
  const res = await client.search("Cervus nippon");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3638 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "inaturalist",
    "query": "Cervus nippon",
    "items": [
      {
        "id": "42210",
        "title": "Cervus nippon",
        "url": "https://www.inaturalist.org/taxa/42210",
        "description": "Sika Deer",
        "fields": {
          "peringkat": "species",
          "observasi": "10944"
        }
      },
      {
        "id": "508461",
        "title": "Cervus nippon centralis",
        "url": "https://www.inaturalist.org/taxa/508461",
        "description": "Honshū Sika Deer",
        "fields": {
          "peringkat": "subspecies",
          "observasi": "3384"
        }
      },
      {
        "id": "361912",
        "title": "Cervus nippon yesoensis",
        "url": "https://www.inaturalist.org/taxa/361912",
        "description": "Hokkaido Sika Deer",
        "fields": {
          "peringkat": "subspecies",
          "observasi": "1206"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.inaturalist.org/v1/taxa?q=Cervus%20nippon&per_page=5",
    "fetchedAt": "2026-12-29T09:59:14.490Z",
    "durationMs": 1228
  }
}
*/
