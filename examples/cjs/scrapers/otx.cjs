/**
 * Example Scraper: OtxScraper (otx)
 * Cara exec:
 *   node examples/cjs/scrapers/otx.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("otx", envConfig("otx"));
  const res = await client.search("example.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4312 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "otx",
    "query": "example.com",
    "items": [
      {
        "id": "95944",
        "title": "example.com",
        "url": "https://otx.alienvault.com/indicator/domain/example.com",
        "description": "Domain",
        "fields": {
          "pulseCount": "50"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://otx.alienvault.com/api/v1/indicators/domain/example.com/general",
    "fetchedAt": "2026-12-29T09:59:37.091Z",
    "durationMs": 2131
  }
}
*/
