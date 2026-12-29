/**
 * Example Scraper: WttrScraper (wttr)
 * Cara exec:
 *   node examples/cjs/scrapers/wttr.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wttr", envConfig("wttr"));
  const res = await client.search("Jakarta");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4557 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "wttr",
    "query": "Jakarta",
    "items": [
      {
        "id": "Jakarta",
        "title": "Ketopang",
        "url": "https://wttr.in/Jakarta",
        "description": "Patchy rain nearby",
        "fields": {
          "temperatureC": "31",
          "feelsLikeC": "36",
          "humidity": "70",
          "windKmph": "9"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://wttr.in/Jakarta?format=j1",
    "fetchedAt": "2026-12-29T10:00:14.840Z",
    "durationMs": 1179
  }
}
*/
