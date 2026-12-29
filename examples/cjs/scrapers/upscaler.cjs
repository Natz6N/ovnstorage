/**
 * Example Scraper: UpscalerScraper (upscaler)
 * Cara exec:
 *   node examples/cjs/scrapers/upscaler.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("upscaler", envConfig("upscaler"));
  const res = await client.upscaleBuffer(readOvnAsset("ovnstorage:assets/background.jpg"), "image/jpeg");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5459 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "UPSCALER_API_ERROR",
    "message": "Image upscale could not be completed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://imageupscaler.com/[redacted]",
    "fetchedAt": "2026-12-29T10:00:09.363Z",
    "durationMs": 2594
  }
}
*/
