/**
 * Example Scraper: YugiohScraper (yugioh)
 * Cara exec:
 *   node examples/cjs/scrapers/yugioh.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("yugioh", envConfig("yugioh"));
  const res = await client.search("dark magician");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3751 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "yugioh",
    "query": "dark magician",
    "items": [
      {
        "id": "46986414",
        "title": "Dark Magician",
        "url": "https://ygoprodeck.com/card/dark-magician-4003",
        "description": "''The ultimate wizard in terms of attack and defense.''",
        "fields": {
          "tipe": "Normal Monster",
          "attack": "2500",
          "defense": "2100"
        }
      },
      {
        "id": "38033121",
        "title": "Dark Magician Girl",
        "url": "https://ygoprodeck.com/card/dark-magician-girl-3219",
        "description": "Gains 300 ATK for every \"Dark Magician\" or \"Magician of Black Chaos\" in the GY.",
        "fields": {
          "tipe": "Effect Monster",
          "attack": "2000",
          "defense": "1700"
        }
      },
      {
        "id": "43892408",
        "title": "Dark Magician Girl the Dragon Knight",
        "url": "https://ygoprodeck.com/card/dark-magician-girl-the-dragon-knight-3746",
        "description": "\"Dark Magician Girl\" + 1 Dragon monster Must be Fusion Summoned with the above Fusion Materials or with \"The Eye of Timaeus\". Once per turn (Quick Effect): You can send 1 card from your hand to the GY, then target 1 face-up card on the field; destroy that targ... (263 chars)",
        "fields": {
          "tipe": "Fusion Monster",
          "attack": "2600",
          "defense": "1700"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=dark%20magician&num=5&offset=0",
    "fetchedAt": "2026-12-29T10:00:15.788Z",
    "durationMs": 770
  }
}
*/
