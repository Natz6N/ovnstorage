/**
 * Example Scraper: Txt2ImgScraper (txt2img)
 * Cara exec:
 *   node examples/cjs/scrapers/txt2img.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("txt2img", envConfig("txt2img"));
  const res = await client.generate("cute anime deer in forest");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2978 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "TXT2IMG_FAILED",
    "message": "getaddrinfo ENOTFOUND unrestrictedaiimagegenerator.com",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://unrestrictedaiimagegenerator.com/[redacted]",
    "fetchedAt": "2026-12-29T10:00:03.491Z",
    "durationMs": 154
  }
}
*/
