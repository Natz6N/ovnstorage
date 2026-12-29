/**
 * Example Scraper: ItchScraper (itch)
 * Cara exec:
 *   node examples/cjs/scrapers/itch.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("itch", envConfig("itch"));
  const res = await client.search("all");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1653 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "itch",
    "query": "all",
    "items": [
      {
        "id": "https://hereisremina.itch.io/chilling-devotion",
        "title": "Chilling Devotion (Day 1-2 Update!) [Free] [Visual Novel]",
        "url": "https://hereisremina.itch.io/chilling-devotion",
        "description": "A winter getaway takes a dangerous turn",
        "fields": {
          "published": "Mon, 30 Dec 2024 18:57:13 GMT"
        }
      },
      {
        "id": "https://tomyself.itch.io/interact-with-me",
        "title": "Interact With Me! [Free] [Visual Novel] [macOS] [Linux] [Android]",
        "url": "https://tomyself.itch.io/interact-with-me",
        "description": "\"Please do...\"",
        "fields": {
          "published": "Thu, 16 Oct 2025 09:54:13 GMT"
        }
      },
      {
        "id": "https://teamsalvato.itch.io/ddlc",
        "title": "Doki Doki Literature Club! [Free] [Visual Novel] [Windows] [macOS] [Linux]",
        "url": "https://teamsalvato.itch.io/ddlc",
        "description": "Will you write the way into her heart?",
        "fields": {
          "published": "Sat, 17 Dec 2016 15:34:50 GMT"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://itch.io/games/free.xml",
    "fetchedAt": "2026-12-29T10:06:54.020Z",
    "durationMs": 437
  }
}
*/
