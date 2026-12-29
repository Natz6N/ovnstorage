/**
 * Example Scraper: GofileScraper (gofile)
 * Cara exec:
 *   node examples/cjs/scrapers/gofile.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("gofile", envConfig("gofile"));
  const res = await client.upload(Buffer.from("hello wsper-js"), "hello.txt");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6191 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "downloadPage": "https://gofile.io/d/hCbKZwF3",
    "fileId": "d717d8d7-2c35-4e28-9563-a42a60dfca3c",
    "name": "hello.txt",
    "size": 14,
    "md5": "ec2ef78d38cb2a4fc74492147d38bfe7"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://store4.gofile.io/contents/uploadfile",
    "fetchedAt": "2026-12-29T09:59:08.700Z",
    "durationMs": 3551
  }
}
*/
