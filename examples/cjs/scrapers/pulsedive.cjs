/**
 * Example Scraper: PulsediveScraper (pulsedive)
 * Cara exec:
 *   node examples/cjs/scrapers/pulsedive.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pulsedive", envConfig("pulsedive"));
  const res = await client.search("example.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3520 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "pulsedive",
    "query": "example.com",
    "items": [
      {
        "id": "156731",
        "title": "example.com",
        "url": "https://pulsedive.com/indicator/?iid=156731",
        "description": "none",
        "fields": {
          "type": "domain",
          "updatedAt": "2026-12-29 08:00:17"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://pulsedive.com/api/info.php?indicator=example.com",
    "fetchedAt": "2026-12-29T09:59:42.724Z",
    "durationMs": 1126
  }
}
*/
