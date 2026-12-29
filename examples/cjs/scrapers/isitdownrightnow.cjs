/**
 * Example Scraper: IsItDownRightNowScraper (isitdownrightnow)
 * Cara exec:
 *   node examples/cjs/scrapers/isitdownrightnow.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("isitdownrightnow", envConfig("isitdownrightnow"));
  const res = await client.search("google.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5556 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "PUBLIC_SEARCH_SCHEMA_INVALID",
    "message": "Public lookup failed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.isitdownrightnow.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:17.538Z",
    "durationMs": 3298
  }
}
*/
