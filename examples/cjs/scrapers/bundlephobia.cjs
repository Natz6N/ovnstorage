/**
 * Example Scraper: BundlephobiaScraper (bundlephobia)
 * Cara exec:
 *   node examples/cjs/scrapers/bundlephobia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bundlephobia", envConfig("bundlephobia"));
  const res = await client.search("lodash");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3356 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "bundlephobia",
    "query": "lodash",
    "items": [
      {
        "id": "lodash@4.18.1",
        "title": "lodash",
        "url": "https://bundlephobia.com/package/lodash%404.18.1",
        "description": "Lodash modular utilities.",
        "fields": {
          "version": "4.18.1",
          "bytes": "71267",
          "gzipBytes": "25842",
          "dependencies": "0"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://bundlephobia.com/api/size?package=lodash",
    "fetchedAt": "2026-12-29T09:58:43.407Z",
    "durationMs": 698
  }
}
*/
