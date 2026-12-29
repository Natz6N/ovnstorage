/**
 * Example Scraper: PhotoAiScraper (photo-ai)
 * Cara exec:
 *   node examples/cjs/scrapers/photo-ai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("photo-ai", envConfig("photo-ai"));
  const res = await client.uploadBuffer(readOvnAsset("ovnstorage:assets/background.jpg"), "sample.jpg");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4494 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "PHOTO_AI_UPLOAD_CODE_MISSING",
    "message": "PhotoAi upload could not be completed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://photoai.imglarger.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:38.275Z",
    "durationMs": 2006
  }
}
*/
