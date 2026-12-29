/**
 * Example Scraper: LikeeScraper (likee)
 * Cara exec:
 *   node examples/cjs/scrapers/likee.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("likee", envConfig("likee"));
  const res = await client.getInfo("https://l.likee.com/v/test123");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2671 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "LIKEE_PARSE_FAILED",
    "message": "Likee video info could not be fetched.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://l.likee.com/[redacted]",
    "fetchedAt": "2026-12-29T10:07:00.122Z",
    "durationMs": 1256
  }
}
*/
