/**
 * Example Scraper: OpenMeteoScraper (open-meteo)
 * Cara exec:
 *   node examples/cjs/scrapers/open-meteo.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("open-meteo", envConfig("open-meteo"));
  const res = await client.getCurrentWeather(-6.2088, 106.8456);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3715 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "latitude": -6.221441,
    "longitude": 106.856186,
    "generationtimeMs": 0.09965896606445312,
    "utcOffsetSeconds": 0,
    "timezone": "GMT",
    "timezoneAbbreviation": "GMT",
    "elevation": 12,
    "currentWeather": {
      "temperature": 30.6,
      "windspeed": 5,
      "winddirection": 291,
      "weathercode": 3,
      "time": "2026-12-29T09:45",
      "isDay": 1,
      "interval": 900
    }
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&current_weather=true",
    "fetchedAt": "2026-12-29T09:59:32.780Z",
    "durationMs": 1842
  }
}
*/
