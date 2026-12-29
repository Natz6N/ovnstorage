/**
 * Example Scraper: TmpfileLinkScraper (tmpfile-link)
 * Cara exec:
 *   node examples/cjs/scrapers/tmpfile-link.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("tmpfile-link", envConfig("tmpfile-link"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3407 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "author": "natzsixn",
    "fileName": "hello.txt",
    "downloadLink": "https://d.tmpfile.link/public/2026-12-29/93c940b3-2d39-4274-bd0f-d59f2bb60e1a/hello.txt",
    "downloadLinkEncoded": "https://d.tmpfile.link/public/2026-12-29/93c940b3-2d39-4274-bd0f-d59f2bb60e1a/hello.txt",
    "size": 14,
    "type": "application/octet-stream",
    "uploadedTo": "public",
    "storageBackend": "r2"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://tmpfile.link/api/upload",
    "fetchedAt": "2026-12-29T10:00:01.374Z",
    "durationMs": 573
  }
}
*/
