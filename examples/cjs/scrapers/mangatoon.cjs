/**
 * Example Scraper: MangatoonScraper (mangatoon)
 * Cara exec:
 *   node examples/cjs/scrapers/mangatoon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mangatoon", envConfig("mangatoon"));
  const res = await client.searchMangatoon("romance");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2965 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "status": 200,
      "creator": "@dehan_j1ng",
      "comic_name": "What a Good Girl",
      "comic_type": "Romance/CEO/UrbanRomance",
      "comic_url": "https://mangatoon.mobi/en/what-a-good-girl?content_id=6121192",
      "comic_thumb": "/images/content_cover_default.webp"
    },
    {
      "status": 200,
      "creator": "@dehan_j1ng",
      "comic_name": "Drowning in Her",
      "comic_type": "Romance/CEO/UrbanRomance",
      "comic_url": "https://mangatoon.mobi/en/drowning-in-her?content_id=6121193",
      "comic_thumb": "/images/content_cover_default.webp"
    },
    {
      "status": 200,
      "creator": "@dehan_j1ng",
      "comic_name": "The Almighty Daughter Runs The World",
      "comic_type": "Schoollife/Romance/TimeTravel/GirlPower/System/Possessive/Contributor",
      "comic_url": "https://mangatoon.mobi/en/the-almighty-daughter-runs-the-world?content_id=5195839",
      "comic_thumb": "/images/content_cover_default.webp"
    },
    "... (+15 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://mangatoon.mobi/en/search?word=romance",
    "fetchedAt": "2026-12-29T09:59:21.275Z",
    "durationMs": 388
  }
}
*/
