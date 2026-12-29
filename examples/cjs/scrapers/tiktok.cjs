/**
 * Example Scraper: TiktokScraper (tiktok)
 * Cara exec:
 *   node examples/cjs/scrapers/tiktok.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tiktok", envConfig("tiktok"));
  const res = await client.searchVideos("coding", 3);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1292 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "TikTok video search could not be fetched.",
    "details": {
      "statusCode": 403,
      "signature": "protection-challenge",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://www.tiktok.com/[redacted]",
    "fetchedAt": "2026-12-29T10:07:28.186Z",
    "durationMs": 128
  }
}
*/
