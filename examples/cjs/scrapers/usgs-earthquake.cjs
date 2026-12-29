/**
 * Example Scraper: UsgsEarthquakeScraper (usgs-earthquake)
 * Cara exec:
 *   node examples/cjs/scrapers/usgs-earthquake.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("usgs-earthquake", envConfig("usgs-earthquake"));
  const res = await client.getSummary("all_day");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4525 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "type": "FeatureCollection",
    "generatedAt": "2026-12-29T10:00:00.000Z",
    "count": 201,
    "events": [
      {
        "id": "nc75485381",
        "magnitude": 0.85,
        "place": "5 km WNW of Cobb, CA",
        "time": "2026-12-29T09:53:23.210Z",
        "updated": "2026-12-29T09:55:00.165Z",
        "url": "https://earthquake.usgs.gov/earthquakes/eventpage/nc75485381",
        "felt": null,
        "cdi": null,
        "mmi": null,
        "alert": null,
        "tsunami": false,
        "significance": 11,
        "type": "earthquake",
        "title": "M 0.9 - 5 km WNW of Cobb, CA",
        "longitude": -122.778663635254,
        "latitude": 38.8390007019043,
        "depthKm": 1.48000001907349,
        "detailUrl": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/detail/nc75485381.geojson",
        "status": "automatic"
      },
      {
        "id": "aka2026ztjewg",
        "magnitude": 1.4,
        "place": "19 km NNE of Four Mile Road, Alaska",
        "time": "2026-12-29T09:37:57.726Z",
        "updated": "2026-12-29T09:40:43.380Z",
        "url": "https://earthquake.usgs.gov/earthquakes/eventpage/aka2026ztjewg",
        "felt": null,
        "cdi": null,
        "mmi": null,
        "alert": null,
        "tsunami": false,
        "significance": 30,
        "type": "earthquake",
        "title": "M 1.4 - 19 km NNE of Four Mile Road, Alaska",
        "longitude": -148.99,
        "latitude": 64.766,
        "depthKm": 5,
        "detailUrl": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/detail/aka2026ztjewg.geojson",
        "status": "automatic"
      },
      {
        "id": "ci41381847",
        "magnitude": 3.43,
        "place": "44 km ENE of Ensenada, B.C., MX",
        "time": "2026-12-29T09:36:52.340Z",
        "updated": "2026-12-29T09:47:30.210Z",
        "url": "https://earthquake.usgs.gov/earthquakes/eventpage/ci41381847",
        "felt": null,
        "cdi": null,
        "mmi": null,
        "alert": null,
        "tsunami": false,
        "significance": 181,
        "type": "earthquake",
        "title": "M 3.4 - 44 km ENE of Ensenada, B.C., MX",
        "longitude": -116.16683,
        "latitude": 31.978,
        "depthKm": 18.18,
        "detailUrl": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/detail/ci41381847.geojson",
        "status": "automatic"
      },
      "... (+198 item lainnya)"
    ],
    "title": "USGS All Earthquakes, Past Day"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://earthquake.usgs.gov/earthqu
... (dipotong, total 2714 karakter)
*/
