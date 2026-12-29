/**
 * Example Scraper: PcGamingWikiScraper (pcgamingwiki)
 * Cara exec:
 *   node examples/cjs/scrapers/pcgamingwiki.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pcgamingwiki", envConfig("pcgamingwiki"));
  const res = await client.search("portal");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3185 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "pcgamingwiki",
    "query": "portal",
    "items": [
      {
        "id": "25899",
        "title": "ZanZarah: The Hidden Portal",
        "url": "https://www.pcgamingwiki.com/w/index.php?curid=25899",
        "description": "|cover = ZanZarah The Hidden Portal cover.jpg ...es/older-games/zanzarah-the-hidden-portal/ Funatics – Zanzarah: The Hidden Portal]</ref>}}",
        "fields": {
          "updatedAt": "2026-11-22T04:00:36Z"
        }
      },
      {
        "id": "130814",
        "title": "Portal of Evil: Stolen Runes Collector's Edition",
        "url": "https://www.pcgamingwiki.com/w/index.php?curid=130814",
        "description": "#REDIRECT [[Portal of Evil: Stolen Runes]]",
        "fields": {
          "updatedAt": "2019-03-14T15:08:24Z"
        }
      },
      {
        "id": "136593",
        "title": "Idle Portal Guardian",
        "url": "https://www.pcgamingwiki.com/w/index.php?curid=136593",
        "description": "|cover = Idle Portal Guardian cover.jpg",
        "fields": {
          "updatedAt": "2025-09-03T01:44:10Z"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.pcgamingwiki.com/w/api.php?action=query&list=search&srsearch=portal&srlimit=5&format=json",
    "fetchedAt": "2026-12-29T09:59:36.597Z",
    "durationMs": 708
  }
}
*/
