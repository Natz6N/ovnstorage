/**
 * Example Scraper: HangarScraper (hangar)
 * Cara exec:
 *   node examples/cjs/scrapers/hangar.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hangar", envConfig("hangar"));
  const res = await client.search("Essentials");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3762 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "hangar",
    "query": "Essentials",
    "items": [
      {
        "id": "23",
        "title": "Essentials",
        "url": "https://hangar.papermc.io/EssentialsX/Essentials",
        "description": "The essential plugin suite for Paper! (and Spigot)",
        "fields": {
          "downloads": "117342",
          "category": "admin_tools"
        }
      },
      {
        "id": "7907",
        "title": "EssentialsReborn",
        "url": "https://hangar.papermc.io/XuViGaN/EssentialsReborn",
        "description": "Folia-compatible EssentialsX 2.22.0 core: commands, kits, warps, homes, economy API.",
        "fields": {
          "downloads": "18",
          "category": "admin_tools"
        }
      },
      {
        "id": "7908",
        "title": "EssentialsRebornChat",
        "url": "https://hangar.papermc.io/XuViGaN/EssentialsRebornChat",
        "description": "Folia-compatible EssentialsXChat: chat formatting and shout for EssentialsReborn.",
        "fields": {
          "downloads": "3",
          "category": "chat"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://hangar.papermc.io/api/v1/projects?q=Essentials&limit=5",
    "fetchedAt": "2026-12-29T09:59:09.270Z",
    "durationMs": 983
  }
}
*/
