/**
 * Example Scraper: DataEuropaScraper (data-europa)
 * Cara exec:
 *   node examples/cjs/scrapers/data-europa.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("data-europa", envConfig("data-europa"));
  const res = await client.searchDatasets("energy");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4038 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "count": 55632,
    "datasets": [
      {
        "id": "energy-rebate-scheme1",
        "title": "Energy Rebate Scheme",
        "description": "<div class=\"ods-dataset-customview-crosslink\"><p>This dataset is linked to the following visualization: <a href=\"https://leicester.huwise.com/explore/assets/visualisation-energy-rebate-scheme/view/\">Visualization - Energy Rebate Scheme</a></p><hr></div><p>The ... (1015 chars)",
        "country": "United Kingdom",
        "catalog": "data.gov.uk",
        "publisher": "Leicester City Council",
        "keywords": [
          "Anti-Poverty",
          "Support",
          "Financial Support"
        ],
        "issued": "",
        "modified": ""
      },
      {
        "id": "https-dane-gov-pl-pl-dataset-2783-program-priorytetowy-energia-plus-realizowany-prze",
        "title": "Program priorytetowy \"Energia Plus\" realizowany przez NFOŚiGW",
        "description": "<p>Program priorytetowy \"Energia Plus\"</p>",
        "country": "Poland",
        "catalog": "dane.gov.pl",
        "publisher": "Narodowy Fundusz Ochrony Środowiska i Gospodarki Wodnej",
        "keywords": [
          "Energia Plus"
        ],
        "issued": "2022-06-30T07:19:53.032955+00:00",
        "modified": "2024-06-28T13:29:04.700340+00:00"
      },
      {
        "id": "territoire-environnement-et-energie-energie",
        "title": "Territory [REDACTED] and energy - Energy",
        "description": "\nThis dataset includes the following resources: \n\n- Monthly electricity supply\n- Energy supply by product type\n- Energy balance by product type\n- Characteristics of the natural gas and d&# networks39;electricity\n- Composition of the national mix of &#39; elect... (1866 chars)",
        "country": "Luxembourg",
        "catalog": "The Luxembourg Data Platform",
        "publisher": "STATEC Institut national de la statistique et des études économiques du Grand-Duché de Luxembourg",
        "keywords": [
          "injection",
          "origine",
          "transformation",
          "... (+31 item lainnya)"
        ],
        "issued": "2026-04-24T14:54:05.308000+00:00",
        "modified": ""
      },
      "... (+7 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://data.europa.eu/api/hub/search/search?q=energy&limit=10",
    "fetchedAt": "2026-12-29T09:58:49.408Z",
    "durationMs": 1395
  }
}
*/
