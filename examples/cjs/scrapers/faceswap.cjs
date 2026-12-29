/**
 * Example Scraper: FaceswapScraper (faceswap)
 * Cara exec:
 *   node examples/cjs/scrapers/faceswap.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("faceswap", envConfig("faceswap"));
  const res = await client.process(readOvnAsset("ovnstorage:assets/background.jpg"), readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4883 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Face swap could not be completed.",
    "details": {
      "statusCode": 403,
      "signature": "protection-challenge",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://api.lovefaceswap.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:01.539Z",
    "durationMs": 2053
  }
}
*/
