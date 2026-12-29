/**
 * Example Scraper: MediaWikiScraper (mediawiki)
 * Cara exec:
 *   node examples/cjs/scrapers/mediawiki.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mediawiki", envConfig("mediawiki"));
  const res = await client.search("Indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (13262 ms)
{
  "ok": false,
  "statusCode": 429,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "MediaWiki search could not be completed.",
    "details": {
      "statusCode": 429,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 429,
    "sourceUrl": "https://www.mediawiki.org/[redacted]",
    "fetchedAt": "2026-12-29T09:59:32.583Z",
    "durationMs": 10781
  }
}
*/
