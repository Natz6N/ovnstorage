/**
 * Example Scraper: HtmlToJpgScraper (html-to-jpg)
 * Cara exec:
 *   node examples/cjs/scrapers/html-to-jpg.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("html-to-jpg", envConfig("html-to-jpg"));
  const res = await client.convertBuffer(Buffer.from("<h1>wsper-js</h1>"), "demo.html");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (8471 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "HTML to JPG conversion could not be completed.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://api.freeconvert.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:15.495Z",
    "durationMs": 5684
  }
}
*/
