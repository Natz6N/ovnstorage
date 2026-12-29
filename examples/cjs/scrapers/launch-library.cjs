/**
 * Example Scraper: LaunchLibraryScraper (launch-library)
 * Cara exec:
 *   node examples/cjs/scrapers/launch-library.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("launch-library", envConfig("launch-library"));
  const res = await client.search("all");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1740 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "launch-library",
    "query": "all",
    "items": [
      {
        "id": "0825dab9-0f0f-4855-818e-3e88038d5799",
        "title": "Falcon 9 Block 5 | USSF-494",
        "url": "https://ll.thespacedevs.com/2.3.0/launches/0825dab9-0f0f-4855-818e-3e88038d5799/",
        "description": "",
        "fields": {
          "jadwalUTC": "2026-12-30T01:20:00Z",
          "status": "Go for Launch"
        }
      },
      {
        "id": "935c53f8-218c-425f-9644-6d083e9aa2fc",
        "title": "Falcon 9 Block 5 | Starlink Group 15-19",
        "url": "https://ll.thespacedevs.com/2.3.0/launches/935c53f8-218c-425f-9644-6d083e9aa2fc/",
        "description": "",
        "fields": {
          "jadwalUTC": "2027-01-02T17:38:00Z",
          "status": "Go for Launch"
        }
      },
      {
        "id": "21561fba-dc41-41b3-9d18-e13339fc3396",
        "title": "H3-30 | IGS Optical Time Diversification 1",
        "url": "https://ll.thespacedevs.com/2.3.0/launches/21561fba-dc41-41b3-9d18-e13339fc3396/",
        "description": "",
        "fields": {
          "jadwalUTC": "2027-01-10T23:00:00Z",
          "status": "Go for Launch"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=5&mode=list",
    "fetchedAt": "2026-12-29T10:06:57.729Z",
    "durationMs": 634
  }
}
*/
