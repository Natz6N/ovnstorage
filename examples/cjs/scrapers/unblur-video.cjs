/**
 * Example Scraper: UnblurVideoScraper (unblur-video)
 * Cara exec:
 *   node examples/cjs/scrapers/unblur-video.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("unblur-video", envConfig("unblur-video"));
  const res = await client.enhance(Buffer.from("sample"), "1080p", "sample.mp4");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1693 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Video enhancement could not be completed.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://api.unblurimage.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:07:31.151Z",
    "durationMs": 541
  }
}
*/
