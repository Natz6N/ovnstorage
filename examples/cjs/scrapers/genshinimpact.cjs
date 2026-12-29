/**
 * Example Scraper: GenshinImpactScraper (genshinimpact)
 * Cara exec:
 *   node examples/cjs/scrapers/genshinimpact.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("genshinimpact", envConfig("genshinimpact"));
  const res = await client.getWikiCategories();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2182 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Genshin Impact wiki categories could not be fetched.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://sg-public-api.hoyolab.com/[redacted]",
    "fetchedAt": "2026-12-29T10:06:44.523Z",
    "durationMs": 629
  }
}
*/
