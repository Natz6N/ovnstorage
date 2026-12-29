/**
 * Example Scraper: UpscalerV3Scraper (upscaler-v3)
 * Cara exec:
 *   node examples/cjs/scrapers/upscaler-v3.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("upscaler-v3", envConfig("upscaler-v3"));
  const res = await client.process(readOvnAsset("ovnstorage:assets/background.jpg"), { scale: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2910 ms)
{
  "ok": false,
  "statusCode": 400,
  "data": null,
  "error": {
    "code": "UPSCALERV3_MISSING_NONCE",
    "message": "nonce must be an explicit non-empty string as required by imageupscaler.com security.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 400,
    "sourceUrl": "[redacted]",
    "fetchedAt": "2026-12-29T10:00:06.641Z",
    "durationMs": 2
  }
}
*/
