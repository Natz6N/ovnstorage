/**
 * Example Scraper: AllTheBabesScraper (allthebabes)
 * Cara exec:
 *   node examples/cjs/scrapers/allthebabes.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("allthebabes", envConfig("allthebabes"));
  const res = await client.searchProfiles("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5088 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "anime",
    "profiles": [
      {
        "slug": "animebby",
        "name": "AnimeBby",
        "url": "https://allthebabes.com/animebby",
        "thumbnail": "https://img.allthebabes.com/profiles/animebby/0-thumb.webp"
      },
      {
        "slug": "anime-lily",
        "name": "Anime Lily",
        "url": "https://allthebabes.com/anime-lily",
        "thumbnail": "https://img.allthebabes.com/profiles/anime-lily/0-thumb.webp"
      },
      {
        "slug": "animee",
        "name": "Animee",
        "url": "https://allthebabes.com/animee",
        "thumbnail": "https://img.allthebabes.com/profiles/animee/0-thumb.webp"
      },
      "... (+8 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://allthebabes.com",
    "fetchedAt": "2026-12-29T10:06:27.923Z",
    "durationMs": 2306
  }
}
*/
