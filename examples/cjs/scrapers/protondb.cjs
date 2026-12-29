/**
 * Example Scraper: ProtonDbScraper (protondb)
 * Cara exec:
 *   node examples/cjs/scrapers/protondb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("protondb", envConfig("protondb"));
  const res = await client.search("620");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1750 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "protondb",
    "query": "620",
    "items": [
      {
        "id": "620",
        "title": "Steam 620",
        "url": "https://www.protondb.com/app/620",
        "description": "platinum",
        "fields": {
          "tier": "platinum",
          "confidence": "strong",
          "reports": "359",
          "score": "0.89"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.protondb.com/api/v1/reports/summaries/620.json",
    "fetchedAt": "2026-12-29T10:07:20.342Z",
    "durationMs": 506
  }
}
*/
