/**
 * Example Scraper: EmailnatorScraper (emailnator)
 * Cara exec:
 *   node examples/cjs/scrapers/emailnator.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("emailnator", envConfig("emailnator"));
  const res = await client.generateEmail();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3188 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "email": "5jaol2d@tmpmailtor.com",
    "type": "PUBLIC",
    "emailTypeId": 1
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.emailnator.com/api/generate-email",
    "fetchedAt": "2026-12-29T09:58:58.251Z",
    "durationMs": 384
  }
}
*/
