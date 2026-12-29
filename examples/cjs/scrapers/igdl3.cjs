/**
 * Example Scraper: Igdl3Scraper (igdl3)
 * Cara exec:
 *   node examples/cjs/scrapers/igdl3.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("igdl3", envConfig("igdl3"));
  const res = await client.download("https://www.instagram.com/p/C8_12345678/");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (9167 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "IGDL3_CREATE_FAILED",
    "message": "Instagram media could not be resolved.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://eoehwyffvhpmvpeblkbi.supabase.co/[redacted]",
    "fetchedAt": "2026-12-29T09:59:17.877Z",
    "durationMs": 6558
  }
}
*/
