/**
 * Example Scraper: InternetArchiveScraper (internet-archive)
 * Cara exec:
 *   node examples/cjs/scrapers/internet-archive.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("internet-archive", envConfig("internet-archive"));
  const res = await client.search("apollo 11");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3534 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "internet-archive",
    "query": "apollo 11",
    "items": [
      {
        "id": "6mzjgbmwa6n79jbzpnrfawbafrcdcb03vwfyszhu",
        "title": "Disco935/WDA1 (Live DiscoFlight Show From New York) 5 31 2020",
        "url": "https://archive.org/details/6mzjgbmwa6n79jbzpnrfawbafrcdcb03vwfyszhu",
        "description": "Today's Live DiscoFlight 5 31 2020Website: www.disco935.com1-Zhane-Hey MR. DJ (Apollo Sun Mix) 2-Fern Kinney-Groove Me (Digital Visions Re-Edit) 3-Gayle Adams-Love Fever (SanFranDisko Re-Edit) 4-Shalamar-A Night To Remember (David Grant Mix Extended)5-Linda Cl... (1000 chars)",
        "fields": {}
      },
      {
        "id": "4r0bn63jt6nrddwiazy7v42dmc4xaituyr1oroxq",
        "title": "ARTBAT - Essential Mix (2019-07-13)",
        "url": "https://archive.org/details/4r0bn63jt6nrddwiazy7v42dmc4xaituyr1oroxq",
        "description": "Pete Tong - ARTBAT Essential Mix Intro (1:46)Reference - Ghetto Nebula (7:14)Mind Against - Forevermore (6:27)Delhia de France - Tremors (Adriatique Remix) (6:14)Fur Coat - Shadow Phase (5:11)Hunter/Game - Lost Soul (10:25)Tadeo - Reflection Nebula 056N (5:48)... (753 chars)",
        "fields": {}
      },
      {
        "id": "075f3945",
        "title": "Case #075: Space Disasters",
        "url": "https://archive.org/details/075f3945",
        "description": "From Columbus to Soyuz 1 to Challenger to Soyuz 11, humans have been risking life and injury to persue space exploration since the beginning. Hear Leon describe the most notable of these space disasters.",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://archive.org/advancedsearch.php?q=apollo%2011&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=description&rows=5&output=json",
    "fetchedAt": "2026-12-29T09:59:15.473Z",
    "durationMs": 1303
  }
}
*/
