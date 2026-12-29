/**
 * Example Scraper: TmpfilesScraper (tmpfiles)
 * Cara exec:
 *   node examples/cjs/scrapers/tmpfiles.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tmpfiles", envConfig("tmpfiles"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4398 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "url": "https://tmpfiles.org/waABEuIVil6a/hello.txt",
    "directUrl": "https://tmpfiles.org/dl/waABEuIVil6a/hello.txt"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://tmpfiles.org/api/v1/upload",
    "fetchedAt": "2026-12-29T10:00:03.079Z",
    "durationMs": 1425
  }
}
*/
