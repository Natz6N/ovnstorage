/**
 * Example Scraper: NanoBananaScraper (nanobanana)
 * Cara exec:
 *   node examples/cjs/scrapers/nanobanana.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("nanobanana", envConfig("nanobanana"));
  const res = await client.edit(readOvnAsset("ovnstorage:assets/background.jpg"), "make it bright anime sky");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (6256 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "NanoBanana edit could not be completed.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://app.live3d.io/[redacted]",
    "fetchedAt": "2026-12-29T09:59:29.065Z",
    "durationMs": 3827
  }
}
*/
