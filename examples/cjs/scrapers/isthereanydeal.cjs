/**
 * Example Scraper: IsThereAnyDealScraper (isthereanydeal)
 * Cara exec:
 *   node examples/cjs/scrapers/isthereanydeal.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("isthereanydeal", envConfig("isthereanydeal"));
  const res = await client.search("all");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1769 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "isthereanydeal",
    "query": "all",
    "items": [
      {
        "id": "/game/alien-isolation/info/",
        "title": "Alien: Isolation",
        "url": "https://isthereanydeal.com/game/alien-isolation/info/",
        "description": "",
        "fields": {
          "price": "Rp 0",
          "discount": "-100%",
          "store": "Epic Game Store"
        }
      },
      {
        "id": "/game/the-seven-enchantments/info/",
        "title": "The Seven Enchantments",
        "url": "https://isthereanydeal.com/game/the-seven-enchantments/info/",
        "description": "",
        "fields": {
          "price": "Rp 0",
          "discount": "-100%",
          "store": "Epic Game Store"
        }
      },
      {
        "id": "/game/together-after-dark/info/",
        "title": "Together After Dark",
        "url": "https://isthereanydeal.com/game/together-after-dark/info/",
        "description": "",
        "fields": {
          "price": "Rp 0",
          "discount": "-100%",
          "store": "Epic Game Store"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://isthereanydeal.com/",
    "fetchedAt": "2026-12-29T10:06:52.373Z",
    "durationMs": 657
  }
}
*/
