/**
 * Example Scraper: RorScraper (ror)
 * Cara exec:
 *   node examples/cjs/scrapers/ror.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ror", envConfig("ror"));
  const res = await client.searchOrganizations("Harvard");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3547 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "numberOfResults": 34,
    "items": [
      {
        "id": "https://ror.org/044hpwe09",
        "name": "IIT@Harvard",
        "status": "active",
        "types": [
          "facility"
        ],
        "country": {
          "code": "US",
          "name": "United States"
        },
        "links": [
          "https://www.iit.it/research/lines/iit-harvard"
        ],
        "aliases": [],
        "acronyms": []
      },
      {
        "id": "https://ror.org/03vek6s52",
        "name": "Harvard University",
        "status": "active",
        "types": [
          "education",
          "funder"
        ],
        "country": {
          "code": "US",
          "name": "United States"
        },
        "links": [
          "https://www.harvard.edu",
          "http://en.wikipedia.org/wiki/Harvard_University"
        ],
        "aliases": [],
        "acronyms": []
      },
      {
        "id": "https://ror.org/006v7bf86",
        "name": "Harvard University Press",
        "status": "active",
        "types": [
          "other"
        ],
        "country": {
          "code": "US",
          "name": "United States"
        },
        "links": [
          "https://www.hup.harvard.edu/",
          "https://en.wikipedia.org/wiki/Harvard_University_Press"
        ],
        "aliases": [],
        "acronyms": [
          "HUP"
        ]
      },
      "... (+17 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.ror.org/organizations?query=Harvard&page=1",
    "fetchedAt": "2026-12-29T10:07:25.283Z",
    "durationMs": 1638
  }
}
*/
