/**
 * Example Scraper: SteamStoreScraper (steam-store)
 * Cara exec:
 *   node examples/cjs/scrapers/steam-store.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("steam-store", envConfig("steam-store"));
  const res = await client.search("portal");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3217 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "steam-store",
    "query": "portal",
    "items": [
      {
        "id": "620",
        "title": "Portal 2",
        "url": "https://store.steampowered.com/app/620",
        "description": "",
        "fields": {
          "mataUang": "USD",
          "hargaMinorUnit": "199",
          "metascore": "95"
        }
      },
      {
        "id": "400",
        "title": "Portal",
        "url": "https://store.steampowered.com/app/400",
        "description": "",
        "fields": {
          "mataUang": "USD",
          "hargaMinorUnit": "199",
          "metascore": "90"
        }
      },
      {
        "id": "374040",
        "title": "Portal Knights",
        "url": "https://store.steampowered.com/app/374040",
        "description": "",
        "fields": {
          "mataUang": "USD",
          "hargaMinorUnit": "299",
          "metascore": "72"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://store.steampowered.com/api/storesearch/?term=portal&l=english&cc=US",
    "fetchedAt": "2026-12-29T09:59:55.366Z",
    "durationMs": 524
  }
}
*/
