/**
 * Example Scraper: TextReplaceScraper (text-replace)
 * Cara exec:
 *   node examples/cjs/scrapers/text-replace.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("text-replace", envConfig("text-replace"));
  const res = await client.replace(readOvnAsset("ovnstorage:assets/dana-logo.png"), "DANA", "WSPER", "sample.png");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4830 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Text replacement could not be completed.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://api.imgupscaler.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:00:00.492Z",
    "durationMs": 2763
  }
}
*/
