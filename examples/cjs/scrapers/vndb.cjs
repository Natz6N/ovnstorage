/**
 * Example Scraper: VndbScraper (vndb)
 * Cara exec:
 *   node examples/cjs/scrapers/vndb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("vndb", envConfig("vndb"));
  const res = await client.search("steins gate");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4287 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "vndb",
    "query": "steins gate",
    "items": [
      {
        "id": "v2002",
        "title": "STEINS;GATE",
        "url": "https://vndb.org/v2002",
        "description": "[b]-Decide The Fate Of All Mankind-[/b] CAN YOU CHANGE THE COURSE OF FATE? AND SAVE THE ONES CLOSEST TO YOU? Steins;Gate follows a rag-tag band of tech-savvy young students who discover the means of changing the past via mail, using a modified microwave. Their... (583 chars)",
        "fields": {
          "released": "2009-10-15",
          "rating": "90.2"
        }
      },
      {
        "id": "v6618",
        "title": "STEINS;GATE: Hiyoku Renri no Darling",
        "url": "https://vndb.org/v6618",
        "description": "After repeated D-mail experiments, Okarin jumps to a world where 3% shift in world line was to be expected. And before he knew it, Kurisu as well as the rest of the members have been gathered and amidst preparations for a banquet. In this world, a new gadget h... (726 chars)",
        "fields": {
          "released": "2011-06-16",
          "rating": "72"
        }
      },
      {
        "id": "v9887",
        "title": "STEINS;GATE: Hen'i Kuukan no Octet",
        "url": "https://vndb.org/v9887",
        "description": "An extension of the True End of the original game. Unlike the modern visual novel format of the original game, this retro game perfectly mimics the style of graphical text adventure games from the 8-bit PC era (e.g. PC-88), with the player typing short command... (752 chars)",
        "fields": {
          "released": "2011-10-28",
          "rating": "65.3"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.vndb.org/kana/vn",
    "fetchedAt": "2026-12-29T10:00:09.469Z",
    "durationMs": 1179
  }
}
*/
