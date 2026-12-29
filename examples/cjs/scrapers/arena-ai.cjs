/**
 * Example Scraper: ArenaAiScraper (arena-ai)
 * Cara exec:
 *   node examples/cjs/scrapers/arena-ai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("arena-ai", envConfig("arena-ai"));
  const res = await client.getCategories();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4991 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "ARENA_CATEGORIES_PARSE_FAILED",
    "message": "Arena AI leaderboard categories could not be fetched.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://api.wulong.dev/[redacted]",
    "fetchedAt": "2026-12-29T09:58:37.477Z",
    "durationMs": 1715
  }
}
*/
