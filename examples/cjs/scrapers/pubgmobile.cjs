/**
 * Example Scraper: PubgMobileScraper (pubgmobile)
 * Cara exec:
 *   node examples/cjs/scrapers/pubgmobile.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pubgmobile", envConfig("pubgmobile"));
  const res = await client.getNews();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2893 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "PUBG MOBILE 2.4 Update Announcement",
      "date": "2023-01-04",
      "url": "https://www.pubgmobile.com/webplat/info/news_version3/35372/60662/60663/60724/60725/m22521/202301/928128.shtml",
      "summary": ""
    },
    {
      "title": "PUBG MOBILE 2.3 Update Announcement",
      "date": "2022-11-15",
      "url": "https://www.pubgmobile.com/webplat/info/news_version3/35372/60662/60663/60724/60725/m22521/202211/925426.shtml",
      "summary": ""
    },
    {
      "title": "PUBG MOBILE 2.2 Update Announcement",
      "date": "2022-09-09",
      "url": "https://www.pubgmobile.com/webplat/info/news_version3/35372/60662/60663/60724/60725/m22521/202209/922032.shtml",
      "summary": ""
    },
    "... (+12 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.pubgmobile.com/webplat/info/news_version3/35372/60662/60663/60724/60725/m22519/list_1.shtml",
    "fetchedAt": "2026-12-29T10:07:21.736Z",
    "durationMs": 1585
  }
}
*/
