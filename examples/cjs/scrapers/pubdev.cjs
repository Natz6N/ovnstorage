/**
 * Example Scraper: PubDevScraper (pubdev)
 * Cara exec:
 *   node examples/cjs/scrapers/pubdev.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("pubdev", envConfig("pubdev"));
  const res = await client.search("dio");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3068 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "pubdev",
    "query": "dio",
    "items": [
      {
        "id": "dio",
        "title": "dio",
        "url": "https://pub.dev/packages/dio",
        "description": "",
        "fields": {}
      },
      {
        "id": "pretty_dio_logger",
        "title": "pretty_dio_logger",
        "url": "https://pub.dev/packages/pretty_dio_logger",
        "description": "",
        "fields": {}
      },
      {
        "id": "dio_cache_interceptor",
        "title": "dio_cache_interceptor",
        "url": "https://pub.dev/packages/dio_cache_interceptor",
        "description": "",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://pub.dev/api/search?q=dio",
    "fetchedAt": "2026-12-29T09:59:40.648Z",
    "durationMs": 528
  }
}
*/
