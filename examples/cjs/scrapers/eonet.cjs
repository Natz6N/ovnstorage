/**
 * Example Scraper: EonetScraper (eonet)
 * Cara exec:
 *   node examples/cjs/scrapers/eonet.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("eonet", envConfig("eonet"));
  const res = await client.search("all");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3337 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "eonet",
    "query": "all",
    "items": [
      {
        "id": "EONET_27376",
        "title": "Tropical Cyclone 08P",
        "url": "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_27376",
        "description": "",
        "fields": {
          "kategori": "Severe Storms",
          "waktu": "2026-12-22T06:00:00Z"
        }
      },
      {
        "id": "EONET_27375",
        "title": "Prescribed Fire Rx Newton 0510, Newton, Texas",
        "url": "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_27375",
        "description": "",
        "fields": {
          "kategori": "Wildfires",
          "waktu": "2026-12-19T11:11:00Z"
        }
      },
      {
        "id": "EONET_27297",
        "title": "Prescribed Fire TPR Texas Point RX, Jefferson, Texas",
        "url": "https://eonet.gsfc.nasa.gov/api/v3/events/EONET_27297",
        "description": "",
        "fields": {
          "kategori": "Wildfires",
          "waktu": "2026-12-15T16:30:00Z"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://eonet.gsfc.nasa.gov/api/v3/events?limit=5&status=open",
    "fetchedAt": "2026-12-29T10:06:39.699Z",
    "durationMs": 1531
  }
}
*/
