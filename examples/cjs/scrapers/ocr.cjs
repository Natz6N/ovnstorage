/**
 * Example Scraper: OcrScraper (ocr)
 * Cara exec:
 *   node examples/cjs/scrapers/ocr.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("ocr", envConfig("ocr"));
  const res = await client.scan(readOvnAsset("ovnstorage:assets/dana-logo.png"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6481 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "text": ""
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.newocr.com/",
    "fetchedAt": "2026-12-29T09:59:34.326Z",
    "durationMs": 4713
  }
}
*/
