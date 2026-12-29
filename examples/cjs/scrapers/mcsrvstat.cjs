/**
 * Example Scraper: McSrvStatScraper (mcsrvstat)
 * Cara exec:
 *   node examples/cjs/scrapers/mcsrvstat.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mcsrvstat", envConfig("mcsrvstat"));
  const res = await client.search("mc.hypixel.net");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2818 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "mcsrvstat",
    "query": "mc.hypixel.net",
    "items": [
      {
        "id": "mc.hypixel.net",
        "title": "mc.hypixel.net",
        "url": "https://mcsrvstat.us/server/mc.hypixel.net",
        "description": "Online",
        "fields": {
          "online": "true",
          "playersOnline": "16771",
          "playersMax": "200000",
          "version": "Requires MC 1.8 / 1.21",
          "motd": "Hypixel Network [1.8/26.4] HOLIDAY SALE - SB 0.28 - RAVENGARD 0.4"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.mcsrvstat.us/3/mc.hypixel.net",
    "fetchedAt": "2026-12-29T09:59:22.036Z",
    "durationMs": 500
  }
}
*/
