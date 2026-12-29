/**
 * Example Scraper: FutureToolsScraper (futuretools)
 * Cara exec:
 *   node examples/cjs/scrapers/futuretools.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("futuretools", envConfig("futuretools"));
  const res = await client.search("image");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4105 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "futuretools",
    "query": "image",
    "items": [
      {
        "id": "/tools/ai-color-match",
        "title": "AI Color Match",
        "url": "https://futuretools.io/tools/ai-color-match",
        "description": "Image Improvement",
        "fields": {}
      },
      {
        "id": "/tools/motionleap",
        "title": "Motionleap",
        "url": "https://futuretools.io/tools/motionleap",
        "description": "Image Improvement",
        "fields": {}
      },
      {
        "id": "/tools/unboring-ai",
        "title": "Unboring.ai",
        "url": "https://futuretools.io/tools/unboring-ai",
        "description": "Video Editing · Image Improvement",
        "fields": {}
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://futuretools.io/",
    "fetchedAt": "2026-12-29T09:59:02.324Z",
    "durationMs": 1516
  }
}
*/
