/**
 * Example Scraper: FaceswapV2Scraper (faceswap-v2)
 * Cara exec:
 *   node examples/cjs/scrapers/faceswap-v2.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("faceswap-v2", envConfig("faceswap-v2"));
  const res = await client.swap("https://example.com/a.jpg", "https://example.com/b.jpg");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4833 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Face swap V2 could not be completed.",
    "details": {
      "statusCode": 405,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://supawork.ai/[redacted]",
    "fetchedAt": "2026-12-29T09:59:01.353Z",
    "durationMs": 2092
  }
}
*/
