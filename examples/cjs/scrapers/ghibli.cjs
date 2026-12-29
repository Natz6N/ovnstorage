/**
 * Example Scraper: GhibliScraper (ghibli)
 * Cara exec:
 *   node examples/cjs/scrapers/ghibli.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ghibli", envConfig("ghibli"));
  const res = await client.search("totoro");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3156 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "ghibli",
    "query": "totoro",
    "items": [
      {
        "id": "58611129-2dbc-4a81-a72f-77ddfc1b1b49",
        "title": "My Neighbor Totoro",
        "url": "https://ghibliapi.vercel.app/films/58611129-2dbc-4a81-a72f-77ddfc1b1b49",
        "description": "Two sisters move to the country with their father in order to be closer to their hospitalized mother, and discover the surrounding trees are inhabited by Totoros, magical spirits of the forest. When the youngest runs away from home, the older sister seeks help... (290 chars)",
        "fields": {
          "sutradara": "Hayao Miyazaki",
          "tahun": "1988",
          "durasiMenit": "86"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://ghibliapi.vercel.app/films",
    "fetchedAt": "2026-12-29T09:59:04.944Z",
    "durationMs": 551
  }
}
*/
