/**
 * Example Scraper: WarframeScraper (warframe)
 * Cara exec:
 *   node examples/cjs/scrapers/warframe.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("warframe", envConfig("warframe"));
  const res = await client.search("excalibur");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4831 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "warframe",
    "query": "excalibur",
    "items": [
      {
        "id": "/Lotus/Types/StoreItems/AvatarImages/Seasonal/AvatarImageGlyphCookieExcalibur",
        "title": "Cookie Excalibur Glyph",
        "url": "https://api.warframestat.us/items/%2FLotus%2FTypes%2FStoreItems%2FAvatarImages%2FSeasonal%2FAvatarImageGlyphCookieExcalibur",
        "description": "A Glyph for your profile.",
        "fields": {
          "tipe": "Glyph",
          "kategori": "Glyphs"
        }
      },
      {
        "id": "/Lotus/Powersuits/Excalibur/Excalibur",
        "title": "Excalibur",
        "url": "https://api.warframestat.us/items/%2FLotus%2FPowersuits%2FExcalibur%2FExcalibur",
        "description": "Excalibur epitomizes the warrior spirit. His master swordsmanship deals high damage. He is the embodiment of martial excellence.",
        "fields": {
          "tipe": "Warframe",
          "kategori": "Warframes"
        }
      },
      {
        "id": "/Lotus/Upgrades/Skins/Excalibur/ExcaliburAgileAnims",
        "title": "Excalibur Agile Animation Set",
        "url": "https://api.warframestat.us/items/%2FLotus%2FUpgrades%2FSkins%2FExcalibur%2FExcaliburAgileAnims",
        "description": "The Agile Animation Set for Excalibur.",
        "fields": {
          "tipe": "Skin",
          "kategori": "Skins"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.warframestat.us/items/search/excalibur",
    "fetchedAt": "2026-12-29T10:00:11.489Z",
    "durationMs": 1352
  }
}
*/
