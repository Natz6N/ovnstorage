/**
 * Example Scraper: PhotooxyScraper (photooxy)
 * Cara exec:
 *   node examples/cjs/scrapers/photooxy.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("photooxy", envConfig("photooxy"));
  const res = await client.create("https://photooxy.com/logo-and-text-effects/shadow-text-effect-in-the-sky-394.html", "WSPER");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2866 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "PHOTOOXY_IMAGE_NOT_FOUND",
    "message": "PhotoOxy image creation failed: Error",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://photooxy.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:37.195Z",
    "durationMs": 638
  }
}
*/
