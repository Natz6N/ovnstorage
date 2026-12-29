/**
 * Example Scraper: TempMailScraper (tempmail)
 * Cara exec:
 *   node examples/cjs/scrapers/tempmail.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tempmail", envConfig("tempmail"));
  const res = await client.createEmail ? await client.createEmail() : await client.generateEmail();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (10238 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "email": "jwithyco@trucdaischool.us",
    "username": "jwithyco",
    "domain": "trucdaischool.us",
    "availableDomains": []
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api-synhs.my.id/api/tools/mailgen/emailgen?action=get",
    "fetchedAt": "2026-12-29T10:00:05.182Z",
    "durationMs": 8019
  }
}
*/
