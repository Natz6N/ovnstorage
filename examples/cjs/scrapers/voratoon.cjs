/**
 * Example Scraper: VoratoonScraper (voratoon)
 * Cara exec:
 *   node examples/cjs/scrapers/voratoon.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("voratoon", envConfig("voratoon"));
  const res = await client.home();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5027 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Failed to fetch Voratoon home page.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://v6.voratoon.com/[redacted]",
    "fetchedAt": "2026-12-29T10:00:10.279Z",
    "durationMs": 1930
  }
}
*/
