/**
 * Example Scraper: LitterboxScraper (litterbox)
 * Cara exec:
 *   node examples/cjs/scrapers/litterbox.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("litterbox", envConfig("litterbox"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt", "1h");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4245 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Litterbox upload could not be completed.",
    "details": {
      "statusCode": 412,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://litterbox.catbox.moe/[redacted]",
    "fetchedAt": "2026-12-29T09:59:21.798Z",
    "durationMs": 1658
  }
}
*/
