/**
 * Example Scraper: DownrScraper (downr)
 * Cara exec:
 *   node examples/cjs/scrapers/downr.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("downr", envConfig("downr"));
  const res = await client.getVideo("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3320 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Downr video details could not be resolved.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://www.youtube.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:55.262Z",
    "durationMs": 1096
  }
}
*/
