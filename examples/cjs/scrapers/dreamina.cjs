/**
 * Example Scraper: DreaminaScraper (dreamina)
 * Cara exec:
 *   node examples/cjs/scrapers/dreamina.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dreamina", envConfig("dreamina"));
  const res = await client.generateImage({ prompt: "cute deer anime chibi illustration" });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3095 ms)
{
  "ok": false,
  "statusCode": 500,
  "data": null,
  "error": {
    "code": "DREAMINA_OVERCHAT_FAILED",
    "message": "Dreamina generation failed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 500,
    "sourceUrl": "dreamina://overchat/[redacted]",
    "fetchedAt": "2026-12-29T09:58:56.269Z",
    "durationMs": 768
  }
}
*/
