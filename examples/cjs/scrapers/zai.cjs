/**
 * Example Scraper: ZaiScraper (zai)
 * Cara exec:
 *   node examples/cjs/scrapers/zai.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("zai", envConfig("zai"));
  const res = await client.chat("Halo singkat, balas OK");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5748 ms)
{
  type: 'chat:completion',
  data: {
    data: { error: [Object], done: true },
    error: { detail: 'Model not available for current user level', code: 403 },
    done: true
  }
}
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "ZAI_COMPLETION_ERROR",
    "message": "Z.ai chat request failed.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://chat.z.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:07:46.368Z",
    "durationMs": 4619
  }
}
*/
