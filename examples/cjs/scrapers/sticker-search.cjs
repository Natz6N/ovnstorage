/**
 * Example Scraper: StickerSearchScraper (sticker-search)
 * Cara exec:
 *   node examples/cjs/scrapers/sticker-search.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("sticker-search", envConfig("sticker-search"));
  const res = await client.searchStickers("anime");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2624 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "STICKER_SEARCH_FAILED",
    "message": "Failed to search stickers.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://getstickerpack.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:56.594Z",
    "durationMs": 259
  }
}
*/
