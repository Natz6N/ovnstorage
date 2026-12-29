/**
 * Example Scraper: CapCutScraper (capcut)
 * Cara exec:
 *   node examples/cjs/scrapers/capcut.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("capcut", envConfig("capcut"));
  const res = await client.download("https://www.capcut.com/t/Zs8k12345/");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4814 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "CapCut video URL could not be resolved.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://www.capcut.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:46.025Z",
    "durationMs": 2130
  }
}
*/
