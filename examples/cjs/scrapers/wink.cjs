/**
 * Example Scraper: WinkScraper (wink)
 * Cara exec:
 *   node examples/cjs/scrapers/wink.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wink", envConfig("wink"));
  const res = await client.enhance(Buffer.from("sample"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3717 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "WINK_ENHANCE_FAILED",
    "message": "Request failed with status code 403",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://wink.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:00:13.072Z",
    "durationMs": 801
  }
}
*/
