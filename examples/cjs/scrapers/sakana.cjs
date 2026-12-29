/**
 * Example Scraper: SakanaScraper (sakana)
 * Cara exec:
 *   node examples/cjs/scrapers/sakana.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("sakana", envConfig("sakana"));
  const res = await client.getModels();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4909 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "SAKANA_MODELS_FAILED",
    "message": "Failed to retrieve Sakana AI models.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "https://chat.sakana.ai/[redacted]",
    "fetchedAt": "2026-12-29T09:59:49.009Z",
    "durationMs": 1317
  }
}
*/
