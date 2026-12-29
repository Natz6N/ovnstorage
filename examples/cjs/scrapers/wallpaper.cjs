/**
 * Example Scraper: WallpaperScraper (wallpaper)
 * Cara exec:
 *   node examples/cjs/scrapers/wallpaper.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wallpaper", envConfig("wallpaper"));
  const res = await client.search("mountain");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5062 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "total": 24,
    "results": [
      {
        "title": "Wallpaper 21w1lx",
        "resolution": "3840x2160",
        "image": "https://w.wallhaven.cc/full/21/wallhaven-21w1lx.jpg",
        "page": "https://wallhaven.cc/w/21w1lx"
      },
      {
        "title": "Wallpaper 9o7opk",
        "resolution": "1920x1200",
        "image": "https://w.wallhaven.cc/full/9o/wallhaven-9o7opk.jpg",
        "page": "https://wallhaven.cc/w/9o7opk"
      },
      {
        "title": "Wallpaper 1qwqyg",
        "resolution": "1920x1080",
        "image": "https://w.wallhaven.cc/full/1q/wallhaven-1qwqyg.jpg",
        "page": "https://wallhaven.cc/w/1qwqyg"
      },
      "... (+21 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://wallhaven.cc/api/v1/search?q=mountain",
    "fetchedAt": "2026-12-29T10:00:11.283Z",
    "durationMs": 1643
  }
}
*/
