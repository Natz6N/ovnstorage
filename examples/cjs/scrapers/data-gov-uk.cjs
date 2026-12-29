/**
 * Example Scraper: DataGovUkScraper (data-gov-uk)
 * Cara exec:
 *   node examples/cjs/scrapers/data-gov-uk.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("data-gov-uk", envConfig("data-gov-uk"));
  const res = await client.searchDatasets("health");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4505 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "count": 5708,
    "datasets": [
      {
        "id": "d44b4f65-563a-4e3c-9a01-f51b4a4dbdd2",
        "name": "health",
        "title": "Health Trust Reference Costs 2014-15",
        "notes": "Reference Costs provide indicators of the unit costs of providing a range of hospital and community services at trust and hospital level, based on information derived from electronic hospital activity systems and HSC trust financial and information returns for... (270 chars)",
        "organization": "OpenDataNI",
        "license": "UK Open Government Licence (OGL)",
        "numResources": 0,
        "tags": [],
        "resources": [],
        "metadataModified": "2026-07-08T13:33:16.922355"
      },
      {
        "id": "b533ca2c-b55f-490b-af0e-1c7bbc6129eb",
        "name": "oral-health",
        "title": "Oral Health",
        "notes": "This public health factsheet describes facts, assets, and strategies related to oral health in Camden.",
        "organization": "London Borough of Camden",
        "license": null,
        "numResources": 1,
        "tags": [
          "health",
          "jsna",
          "oral health",
          "... (+1 item lainnya)"
        ],
        "resources": [
          "[MaxDepth]"
        ],
        "metadataModified": "2023-09-14T05:25:17.291761"
      },
      {
        "id": "740cf9e2-6c7c-422e-8518-53dabc1dbda2",
        "name": "health-services",
        "title": "Health Services",
        "notes": "shows the location of health services in lambeth",
        "organization": "London Borough of Lambeth",
        "license": null,
        "numResources": 2,
        "tags": [
          "health",
          "maps",
          "open data"
        ],
        "resources": [
          "[MaxDepth]",
          "[MaxDepth]"
        ],
        "metadataModified": "2026-07-08T13:32:04.147979"
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://ckan.publishing.service.gov.uk/api/3/action/package_search?q=health&rows=10",
    "fetchedAt": "2026-12-29T09:58:50.360Z",
    "durationMs": 1729
  }
}
*/
