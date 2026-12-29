/**
 * Example Scraper: SswebScraper (ssweb)
 * Cara exec:
 *   node examples/cjs/scrapers/ssweb.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ssweb", envConfig("ssweb"));
  const res = await client.screenshotWeb("https://example.com");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (7335 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": "keterangan ini valid coba sendiri jangan manja",
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.screenshotmachine.com/serve.php?file=result",
    "fetchedAt": "2026-12-29T09:59:58.690Z",
    "durationMs": 4551
  }
}
*/
