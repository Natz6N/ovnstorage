/**
 * Example Scraper: ArticScraper (artic)
 * Cara exec:
 *   node examples/cjs/scrapers/artic.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("artic", envConfig("artic"));
  const res = await client.search("monet");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3129 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Public lookup failed.",
    "details": {
      "statusCode": 403,
      "signature": "protection-challenge",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://api.artic.edu/[redacted]",
    "fetchedAt": "2026-12-29T09:58:38.938Z",
    "durationMs": 527
  }
}
*/
