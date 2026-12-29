/**
 * Example Scraper: SakuraNovelScraper (sakura-novel)
 * Cara exec:
 *   node examples/cjs/scrapers/sakura-novel.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("sakura-novel", envConfig("sakura-novel"));
  const res = await client.search("isekai");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4261 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "SAKURA_NOVEL_SEARCH_FAILED",
    "message": "SakuraNovel search could not be completed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://sakuranovel.id/[redacted]",
    "fetchedAt": "2026-12-29T09:59:49.386Z",
    "durationMs": 897
  }
}
*/
