/**
 * Example Scraper: GoqrScraper (goqr)
 * Cara exec:
 *   node examples/cjs/scrapers/goqr.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("goqr", envConfig("goqr"));
  const res = await client.generateQrCode("https://www.npmjs.com/package/wsper-js", "200x200");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4406 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": "keterangan ini valid coba sendiri jangan manja",
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.qrserver.com/v1/create-qr-code/?data=https%3A%2F%2Fwww.npmjs.com%2Fpackage%2Fwsper-js&size=200x200",
    "fetchedAt": "2026-12-29T09:59:08.478Z",
    "durationMs": 1876
  }
}
*/
