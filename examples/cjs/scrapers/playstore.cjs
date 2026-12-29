/**
 * Example Scraper: PlayStoreScraper (playstore)
 * Cara exec:
 *   node examples/cjs/scrapers/playstore.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("playstore", envConfig("playstore"));
  const res = await client.search("whatsapp");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3682 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "name": "WhatsApp Messenger",
      "appId": "com.whatsapp",
      "url": "https://play.google.com/store/apps/details?id=com.whatsapp",
      "developer": "",
      "ratingText": "",
      "rating": "",
      "developerUrl": ""
    },
    {
      "name": "WhatsApp Business",
      "appId": "com.whatsapp.w4b",
      "url": "https://play.google.com/store/apps/details?id=com.whatsapp.w4b",
      "developer": "WhatsApp LLC",
      "ratingText": "4,6star",
      "rating": "4,6",
      "developerUrl": "https://play.google.com/store/apps/developer?id=WhatsApp%20LLC"
    },
    {
      "name": "Messenger",
      "appId": "com.facebook.orca",
      "url": "https://play.google.com/store/apps/details?id=com.facebook.orca",
      "developer": "Meta Platforms, Inc.",
      "ratingText": "4,7star",
      "rating": "4,7",
      "developerUrl": "https://play.google.com/store/apps/developer?id=Meta%20Platforms%2C%20Inc."
    },
    "... (+2 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://play.google.com/store/search?q=whatsapp&c=apps&hl=id",
    "fetchedAt": "2026-12-29T09:59:39.921Z",
    "durationMs": 1364
  }
}
*/
