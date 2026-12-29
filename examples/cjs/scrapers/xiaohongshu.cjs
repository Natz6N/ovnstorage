/**
 * Example Scraper: XiaohongshuScraper (xiaohongshu)
 * Cara exec:
 *   node examples/cjs/scrapers/xiaohongshu.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("xiaohongshu", envConfig("xiaohongshu"));
  const res = await client.getNote("https://www.xiaohongshu.com/explore/000000000000000000000000");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5660 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "XIAOHONGSHU_PARSE_FAILED",
    "message": "Xiaohongshu note could not be fetched.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.xiaohongshu.com/[redacted]",
    "fetchedAt": "2026-12-29T10:00:17.001Z",
    "durationMs": 2617
  }
}
*/
