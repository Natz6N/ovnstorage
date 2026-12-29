/**
 * Example Scraper: StackExchangeScraper (stackexchange)
 * Cara exec:
 *   node examples/cjs/scrapers/stackexchange.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("stackexchange", envConfig("stackexchange"));
  const res = await client.search("javascript promise");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4006 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "title": "How to wait for a JavaScript Promise to resolve before resuming function?",
      "link": "https://stackoverflow.com/questions/28921127/how-to-wait-for-a-javascript-promise-to-resolve-before-resuming-function",
      "score": 193,
      "is_answered": true,
      "view_count": 506297,
      "answer_count": 6,
      "creation_date": 1425769484,
      "tags": [
        "javascript",
        "asynchronous",
        "promise",
        "... (+2 item lainnya)"
      ]
    },
    {
      "title": "Mutex in JavaScript - promise based, but lock is not exclusive?",
      "link": "https://stackoverflow.com/questions/51086688/mutex-in-javascript-promise-based-but-lock-is-not-exclusive",
      "score": 12,
      "is_answered": true,
      "view_count": 15476,
      "answer_count": 4,
      "creation_date": 1530199894,
      "tags": [
        "javascript",
        "mutex"
      ]
    },
    {
      "title": "JavaScript promise resolve duration",
      "link": "https://stackoverflow.com/questions/56012017/javascript-promise-resolve-duration",
      "score": 1,
      "is_answered": true,
      "view_count": 1101,
      "answer_count": 3,
      "creation_date": 1557174598,
      "tags": [
        "javascript",
        "es6-promise"
      ]
    },
    "... (+27 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.stackexchange.com/2.3/search?order=desc&sort=activity&intitle=javascript+promise&site=stackoverflow",
    "fetchedAt": "2026-12-29T09:59:55.665Z",
    "durationMs": 1258
  }
}
*/
