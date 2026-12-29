/**
 * Example Scraper: SnapsaveScraper (snapsave)
 * Cara exec:
 *   node examples/cjs/scrapers/snapsave.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("snapsave", envConfig("snapsave"));
  const res = await client.downloadFacebookVideo("https://www.facebook.com/watch/?v=10153231379946729");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4790 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "success": true,
    "id": "10153231379946729",
    "title": "How to share with just friends.",
    "links": {
      "Download Low Quality": "https://video-dfw5-1.xx.fbcdn.net/o1/v/t2/f2/m412/AQPDgRV9V2PYO_w-FpS9mWksJUNa6nzo72e4fNgwnFRA6ON_JJcQJo33911K-5GrMaUhzZeqVnfY8qajZDky6Yw.mp4?_nc_cat=111&_nc_sid=8bf8fe&_nc_ht=video-dfw5-1.xx.fbcdn.net&_nc_ohc=aGFvdT4zNrEQ7kNvwFWubri&efg=eyJ2ZW5jb2RlX3RhZyI6In... (789 chars)",
      "Download High Quality": "https://video-dfw6-1.xx.fbcdn.net/o1/v/t2/f2/m412/AQO00w7gkHtBwvAKd2SCYhroaNCqSwBQ52S2KsO2HwmohEiR_GoAwy8VIVzshQP4cIHoXexac9D3IR_1OBxPgGE.mp4?_nc_cat=101&_nc_sid=8bf8fe&_nc_ht=video-dfw6-1.xx.fbcdn.net&_nc_ohc=lLFL_zcfzzAQ7kNvwHJaSmF&efg=eyJ2ZW5jb2RlX3RhZyI6In... (787 chars)"
    }
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://facebook-video-downloader.fly.dev/app/main.php",
    "fetchedAt": "2026-12-29T09:59:54.195Z",
    "durationMs": 2038
  }
}
*/
