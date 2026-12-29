/**
 * Example Scraper: BMKGScraper (bmkg)
 * Cara exec:
 *   node examples/cjs/scrapers/bmkg.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bmkg", envConfig("bmkg"));
  const res = await client.getAutogempa();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3533 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "raw": {
      "Infogempa": {
        "gempa": {
          "Tanggal": "29 Des 2026",
          "Jam": "12:08:13 WIB",
          "DateTime": "2026-12-29T05:08:13+00:00",
          "Coordinates": "0.91,117.96",
          "Lintang": "0.91 LU",
          "Bujur": "117.96 BT",
          "Magnitude": "3.4",
          "Kedalaman": "11 km",
          "Wilayah": "Pusat gempa berada di darat 102 km Timur Laut Bontang",
          "Potensi": "Gempa ini dirasakan untuk diteruskan pada masyarakat",
          "Dirasakan": "II - III Sangkulirang, Kutai Timur",
          "Shakemap": "20261229120813.mmi.jpg"
        }
      }
    },
    "earthquakes": [
      {
        "tanggal": "29 Des 2026",
        "jam": "12:08:13 WIB",
        "datetime": "2026-12-29T05:08:13+00:00",
        "coordinates": "0.91,117.96",
        "lintang": "0.91 LU",
        "bujur": "117.96 BT",
        "magnitude": "3.4",
        "kedalaman": "11 km",
        "wilayah": "Pusat gempa berada di darat 102 km Timur Laut Bontang",
        "potensi": "Gempa ini dirasakan untuk diteruskan pada masyarakat",
        "dirasakan": "II - III Sangkulirang, Kutai Timur",
        "shakemap": "20261229120813.mmi.jpg"
      }
    ],
    "totalEarthquakes": 1,
    "retrievedAt": "2026-12-29T09:58:41.722Z"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json",
    "fetchedAt": "2026-12-29T09:58:41.725Z",
    "durationMs": 983
  }
}
*/
