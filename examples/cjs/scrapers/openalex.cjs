/**
 * Example Scraper: OpenAlexScraper (openalex)
 * Cara exec:
 *   node examples/cjs/scrapers/openalex.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("openalex", envConfig("openalex"));
  const res = await client.searchWorks("deep learning");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3974 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "meta": {
      "count": 6569596,
      "page": 1,
      "perPage": 10,
      "dbResponseTimeMs": 430
    },
    "results": [
      {
        "id": "https://openalex.org/W2557283755",
        "doi": null,
        "title": "Deep Learning",
        "displayName": "Deep Learning",
        "publicationYear": 2016,
        "type": "book",
        "citedByCount": 24253,
        "openAccess": {
          "isOa": false,
          "oaUrl": null
        }
      },
      {
        "id": "https://openalex.org/W2919115771",
        "doi": "https://doi.org/10.1038/nature14539",
        "title": "Deep learning",
        "displayName": "Deep learning",
        "publicationYear": 2015,
        "type": "review",
        "citedByCount": 117897,
        "openAccess": {
          "isOa": true,
          "oaUrl": "https://hal.science/hal-04206682v1/file/Lecun2015.pdf"
        }
      },
      {
        "id": "https://openalex.org/W4245888765",
        "doi": "https://doi.org/10.7551/mitpress/11171.001.0001",
        "title": "Deep Learning",
        "displayName": "Deep Learning",
        "publicationYear": 2019,
        "type": "book",
        "citedByCount": 786,
        "openAccess": {
          "isOa": false,
          "oaUrl": null
        }
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.openalex.org/works?search=deep+learning&page=1&per-page=10",
    "fetchedAt": "2026-12-29T10:07:14.499Z",
    "durationMs": 2766
  }
}
*/
