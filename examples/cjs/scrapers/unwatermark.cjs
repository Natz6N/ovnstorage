/**
 * Example Scraper: UnwatermarkScraper (unwatermark)
 * Cara exec:
 *   node examples/cjs/scrapers/unwatermark.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("unwatermark", envConfig("unwatermark"));
  const res = await client.restore(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4649 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Image restoration could not be completed.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://api.unwatermark.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:00:08.153Z",
    "durationMs": 1673
  }
}
*/
