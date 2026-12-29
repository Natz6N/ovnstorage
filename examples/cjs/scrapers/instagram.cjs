/**
 * Example Scraper: InstagramScraper (instagram)
 * Cara exec:
 *   node examples/cjs/scrapers/instagram.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("instagram", envConfig("instagram"));
  const res = await client.getProfile("instagram");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1734 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Instagram profile could not be fetched.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "[redacted]",
    "fetchedAt": "2026-12-29T10:06:50.600Z",
    "durationMs": 643
  }
}
*/
