/**
 * Example Scraper: RedditScraper (reddit)
 * Cara exec:
 *   node examples/cjs/scrapers/reddit.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("reddit", envConfig("reddit"));
  const res = await client.download("https://www.reddit.com/r/programming/comments/1/sample/");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3439 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "REDDIT_FAILED",
    "message": "Failed to download media from Reddit post.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://www.reddit.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:43.051Z",
    "durationMs": 1108
  }
}
*/
