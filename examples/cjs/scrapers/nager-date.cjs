/**
 * Example Scraper: NagerDateScraper (nager-date)
 * Cara exec:
 *   node examples/cjs/scrapers/nager-date.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nager-date", envConfig("nager-date"));
  const res = await client.search("US 2026");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1852 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "nager-date",
    "query": "US 2026",
    "items": [
      {
        "id": "2026-01-01:New Year's Day",
        "title": "New Year's Day",
        "url": "https://date.nager.at/PublicHoliday/US/2026",
        "description": "New Year's Day",
        "fields": {
          "tanggal": "2026-01-01",
          "negara": "US"
        }
      },
      {
        "id": "2026-01-19:Martin Luther King, Jr. Day",
        "title": "Martin Luther King, Jr. Day",
        "url": "https://date.nager.at/PublicHoliday/US/2026",
        "description": "Martin Luther King, Jr. Day",
        "fields": {
          "tanggal": "2026-01-19",
          "negara": "US"
        }
      },
      {
        "id": "2026-02-12:Lincoln's Birthday",
        "title": "Lincoln's Birthday",
        "url": "https://date.nager.at/PublicHoliday/US/2026",
        "description": "Lincoln's Birthday",
        "fields": {
          "tanggal": "2026-02-12",
          "negara": "US"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://date.nager.at/api/v3/PublicHolidays/2026/US",
    "fetchedAt": "2026-12-29T10:07:05.559Z",
    "durationMs": 486
  }
}
*/
