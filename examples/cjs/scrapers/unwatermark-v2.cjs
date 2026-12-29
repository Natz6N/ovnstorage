/**
 * Example Scraper: UnwatermarkV2Scraper (unwatermark-v2)
 * Cara exec:
 *   node examples/cjs/scrapers/unwatermark-v2.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("unwatermark-v2", envConfig("unwatermark-v2"));
  const res = await client.restore(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (14548 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "buffer": "keterangan ini valid coba sendiri jangan manja",
    "mimeType": "image/jpeg",
    "taskId": "862c7a46-c098-4634-8ccf-1399abe793b3"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://phototune.ai/remove-watermarks",
    "fetchedAt": "2026-12-29T10:07:44.374Z",
    "durationMs": 13375
  }
}
*/
