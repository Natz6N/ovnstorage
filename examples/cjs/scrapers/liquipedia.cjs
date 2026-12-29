/**
 * Example Scraper: LiquipediaScraper (liquipedia)
 * Cara exec:
 *   node examples/cjs/scrapers/liquipedia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("liquipedia", envConfig("liquipedia"));
  const res = await client.search("EVOS");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5361 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "items": [
      {
        "pageid": 53304,
        "title": "EVOS Esports",
        "snippet": "Disbanded: 2019-09-20 EVOS Esports (formerly known as Zero Latitude) is an Indonesian gaming organization. Founded in August 2016, EVOS aims to bring evolution",
        "timestamp": "2025-09-05T08:45:25Z"
      },
      {
        "pageid": 78469,
        "title": "ESL One/Hamburg/2018",
        "snippet": "53m31s 40m14s + Add details EVOS EVOS Esports EVOS Esports 1 1 coL compLexity compLexity Gaming October 23, 2018 - 17:00 CEST EVOS Esports 1:1(Bo2) compLexity",
        "timestamp": "2026-06-08T15:08:35Z"
      },
      {
        "pageid": 74551,
        "title": "JoinDOTA League/Season 12/Asia",
        "snippet": "Electrify 41m21s 31m08s + Add details EVOS EVOS Esports EVOS Esports 2 0 496 496 Gaming 496 January 29, 2018 - 19:30 SGT EVOS Esports 2:0(Bo2) 496 Gaming 29m56s",
        "timestamp": "2026-06-08T10:59:17Z"
      },
      "... (+7 item lainnya)"
    ],
    "totalHits": 427
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://liquipedia.net/dota2/api.php?action=query&list=search&srsearch=EVOS&srlimit=10&format=json",
    "fetchedAt": "2026-12-29T09:59:22.907Z",
    "durationMs": 2868
  }
}
*/
