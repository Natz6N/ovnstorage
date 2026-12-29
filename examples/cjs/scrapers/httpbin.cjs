/**
 * Example Scraper: HttpbinScraper (httpbin)
 * Cara exec:
 *   node examples/cjs/scrapers/httpbin.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("httpbin", envConfig("httpbin"));
  const res = await client.search("get");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3983 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "httpbin",
    "query": "get",
    "items": [
      {
        "id": "get",
        "title": "HTTP request echo",
        "url": "https://httpbin.org/",
        "description": "get",
        "fields": {
          "userAgent": "wsper-js/0.1 public-search",
          "accept": "application/json"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://httpbin.org/get?wsper=get",
    "fetchedAt": "2026-12-29T09:59:11.927Z",
    "durationMs": 1207
  }
}
*/
