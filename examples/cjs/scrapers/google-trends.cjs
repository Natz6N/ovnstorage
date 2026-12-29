/**
 * Example Scraper: GoogleTrendsScraper (google-trends)
 * Cara exec:
 *   node examples/cjs/scrapers/google-trends.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("google-trends", envConfig("google-trends"));
  const res = await client.search("ID");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2962 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "google-trends",
    "query": "ID",
    "items": [
      {
        "id": "https://trends.google.com/trending/rss?geo=ID",
        "title": "anne hathaway",
        "url": "https://trends.google.com/trending/rss?geo=ID",
        "description": "",
        "fields": {
          "published": "Tue, 29 Dec 2026 01:30:00 -0800"
        }
      },
      {
        "id": "https://trends.google.com/trending/rss?geo=ID",
        "title": "liga australia",
        "url": "https://trends.google.com/trending/rss?geo=ID",
        "description": "",
        "fields": {
          "published": "Tue, 29 Dec 2026 01:10:00 -0800"
        }
      },
      {
        "id": "https://trends.google.com/trending/rss?geo=ID",
        "title": "changxin memory technologies",
        "url": "https://trends.google.com/trending/rss?geo=ID",
        "description": "",
        "fields": {
          "published": "Tue, 29 Dec 2026 01:00:00 -0800"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://trends.google.com/trending/rss?geo=ID",
    "fetchedAt": "2026-12-29T09:59:06.859Z",
    "durationMs": 327
  }
}
*/
