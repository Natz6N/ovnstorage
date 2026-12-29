/**
 * Example Scraper: Sub4unlockScraper (sub4unlock)
 * Cara exec:
 *   node examples/cjs/scrapers/sub4unlock.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("sub4unlock", envConfig("sub4unlock"));
  const res = await client.bypass("https://sub4unlock.io/sample");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3819 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to bypass sub4unlock page.",
    "details": {
      "statusCode": 410,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://sub4unlock.io/[redacted]",
    "fetchedAt": "2026-12-29T09:59:57.967Z",
    "durationMs": 1517
  }
}
*/
