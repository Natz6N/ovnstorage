/**
 * Example Scraper: ImgdropScraper (imgdrop)
 * Cara exec:
 *   node examples/cjs/scrapers/imgdrop.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("imgdrop", envConfig("imgdrop"));
  const res = await client.upload(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3058 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "IMGDROP_UPLOAD_FAILED",
    "message": "Upload failed on ImgDrop.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://imgdrop.web.id/[redacted]",
    "fetchedAt": "2026-12-29T09:59:12.804Z",
    "durationMs": 445
  }
}
*/
