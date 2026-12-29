/**
 * Example Scraper: UrlscanScraper (urlscan)
 * Cara exec:
 *   node examples/cjs/scrapers/urlscan.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("urlscan", envConfig("urlscan"));
  const res = await client.search("example.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4329 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "urlscan",
    "query": "example.com",
    "items": [
      {
        "id": "01a2c139-5572-74ce-8055-c40ab47410cb",
        "title": "nanaimobulletin.com",
        "url": "https://urlscan.io/result/01a2c139-5572-74ce-8055-c40ab47410cb/",
        "description": "Nanaimo News Bulletin",
        "fields": {
          "scannedAt": "2026-12-29T09:55:29.229Z",
          "screenshot": "https://urlscan.io/screenshots/01a2c139-5572-74ce-8055-c40ab47410cb.png",
          "status": "200"
        }
      },
      {
        "id": "01a2c131-d398-75bf-bbfe-0b1979f54ee9",
        "title": "www.yahoo.com",
        "url": "https://urlscan.io/result/01a2c131-d398-75bf-bbfe-0b1979f54ee9/",
        "description": "Yahoo | Mail, Weather, Search, Politics, News, Finance, Sports & Videos",
        "fields": {
          "scannedAt": "2026-12-29T09:47:20.951Z",
          "screenshot": "https://urlscan.io/screenshots/01a2c131-d398-75bf-bbfe-0b1979f54ee9.png",
          "status": "200"
        }
      },
      {
        "id": "01a2c131-26d0-775c-b65c-55796452c839",
        "title": "qunex.online",
        "url": "https://urlscan.io/result/01a2c131-26d0-775c-b65c-55796452c839/",
        "description": "Qunex - Nail, Hair & Outfit Ideas by Anna",
        "fields": {
          "scannedAt": "2026-12-29T09:46:34.236Z",
          "screenshot": "https://urlscan.io/screenshots/01a2c131-26d0-775c-b65c-55796452c839.png",
          "status": "200"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://urlscan.io/api/v1/search/?q=example.com&size=5",
    "fetchedAt": "2026-12-29T10:00:08.455Z",
    "durationMs": 1485
  }
}
*/
