/**
 * Example Scraper: NanoBananaV2Scraper (nanobanana-v2)
 * Cara exec:
 *   node examples/cjs/scrapers/nanobanana-v2.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("nanobanana-v2", envConfig("nanobanana-v2"));
  const res = await client.edit(readOvnAsset("ovnstorage:assets/background.jpg"), "add soft golden sunlight");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5408 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Image editing could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://banana-nano.ai/[redacted]",
    "fetchedAt": "2026-12-29T09:59:27.461Z",
    "durationMs": 3087
  }
}
*/
