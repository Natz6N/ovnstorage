/**
 * Example Scraper: OpenCanadaScraper (open-canada)
 * Cara exec:
 *   node examples/cjs/scrapers/open-canada.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("open-canada", envConfig("open-canada"));
  const res = await client.searchDatasets("weather");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4731 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "count": 553,
    "datasets": [
      {
        "id": "0eaf158e-9c94-5416-92d1-f5ceae31b99a",
        "name": "0eaf158e-9c94-5416-92d1-f5ceae31b99a",
        "title": "Weather Stations",
        "notes": "Contained within the 4th Edition (1974) of the Atlas of Canada is a set of two maps. The first map shows the location of weather stations. Stations are denoted as having 25 to 30 year records within the period 1931 to 1960. As well, whether the station collect... (590 chars)",
        "organization": "Natural Resources Canada | Ressources naturelles Canada",
        "license": "Open Government Licence - Canada",
        "numResources": 6,
        "tags": [],
        "resources": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+3 item lainnya)"
        ],
        "metadataModified": "2022-03-14T19:36:07.995335"
      },
      {
        "id": "c05f4543-e68d-598b-9cf1-b5f188d00fd4",
        "name": "c05f4543-e68d-598b-9cf1-b5f188d00fd4",
        "title": "Typical Weather Situations",
        "notes": "Contained within the 3rd Edition (1957) of the Atlas of Canada is a map that shows the typical weather situations by means of four surface weather maps: for February 18th, circa 1954; April 19th, circa 1955; July 3rd, circa 1955; and October 12th, circa 1954. ... (494 chars)",
        "organization": "Natural Resources Canada | Ressources naturelles Canada",
        "license": "Open Government Licence - Canada",
        "numResources": 4,
        "tags": [],
        "resources": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+1 item lainnya)"
        ],
        "metadataModified": "2022-03-14T19:51:10.848957"
      },
      {
        "id": "6059da1d-e1da-4f2b-a420-b5c2a130eeaa",
        "name": "6059da1d-e1da-4f2b-a420-b5c2a130eeaa",
        "title": "Weather Radar - DPQPE",
        "notes": "DPQPE product: DPQPE stands for: Dual Polarization Quantitative Precipitation Estimation. The DPQPE product is available only for S-Band radars. It is a two-dimensional representation of the precipitation rate estimated by the lowest sweep of the radar (elevat... (713 chars)",
        "organization": "Environment and Climate Change Canada | Environnement et Changement climatique Canada",
        "license": "Open Government Licence - Canada",
        "numResources": 6,
        "tags": [],
        "resources": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+3 item lainnya)"
        ],
        "m
... (dipotong, total 2919 karakter)
*/
