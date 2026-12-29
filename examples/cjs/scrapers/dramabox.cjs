/**
 * Example Scraper: DramaboxScraper (dramabox)
 * Cara exec:
 *   node examples/cjs/scrapers/dramabox.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dramabox", envConfig("dramabox"));
  const res = await client.search("love");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3775 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "query": "love",
    "total": 20,
    "results": [
      {
        "id": "41000105764",
        "title": "Love The Way You Lie",
        "episodes": 59,
        "description": "Molly’s sister didn’t just swipe her boyfriend Connor—she also snatched her inheritance, leaving Molly high and dry. Fueled by alcohol and vengeance, Molly hatches a wild plan: seduce Connor’s attractive uncle, Adrian. Little does she know, her half-baked sche... (348 chars)",
        "cover": "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000105764/41000105764.jpg?t=1766046620081&image_process=resize,h_300",
        "playUrl": "https://www.dramabox.com/video/41000105764_Love-The-Way-You-Lie/578668219_Episode-1"
      },
      {
        "id": "41000103780",
        "title": "Love's Encore",
        "episodes": 99,
        "description": "To get his revenge, Luke Clark masks his identity for years and marries his enemy’s daughter, Nancy Beck. He then abandons her after killing her father. Unable to accept this, Nancy loses hope and ends her life. Meanwhile, Luke learns that her father was not h... (402 chars)",
        "cover": "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000103780/41000103780.jpg?t=1749451505339&image_process=resize,h_300",
        "playUrl": "https://www.dramabox.com/video/41000103780_Love-s-Encore/573005546_Episode-1"
      },
      {
        "id": "41000104494",
        "title": "Love's Detour to Destiny",
        "episodes": 85,
        "description": "Mia Cole has been married to Joe Holt for three years when she catches him in bed with Sue Cole on the day of their third wedding anniversary. After seeking a divorce, Mia reclaims her title as the founder of MY Corp and overcomes Sue, resolving the misunderst... (376 chars)",
        "cover": "https://hwztchapter.dramaboxdb.com/data/cppartner/4x1/41x0/410x0/41000104494/41000104494.jpg?t=1721814633584&image_process=resize,h_300",
        "playUrl": "https://www.dramabox.com/video/41000104494_Love-s-Detour-to-Destiny/575892858_Episode-1"
      },
      "... (+17 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.dramabox.com/search?searchValue=love",
    "fetchedAt": "2026-12-29T09:58:56.661Z",
    "durationMs": 1709
  }
}
*/
