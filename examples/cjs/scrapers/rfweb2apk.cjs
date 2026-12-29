/**
 * Example Scraper: Rfweb2apkScraper (rfweb2apk)
 * Cara exec:
 *   node examples/cjs/scrapers/rfweb2apk.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("rfweb2apk", envConfig("rfweb2apk"));
  const res = await client.buildUrl("https://example.com", { appName: "DemoApp" });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4042 ms)
{
  "ok": false,
  "statusCode": 400,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to build APK from website URL.",
    "details": {
      "statusCode": 400,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 400,
    "sourceUrl": "https://rfweb2apk.rfdevv.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:47.093Z",
    "durationMs": 311
  }
}
*/
