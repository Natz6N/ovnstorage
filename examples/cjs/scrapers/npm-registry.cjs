/**
 * Example Scraper: NpmRegistryScraper (npm-registry)
 * Cara exec:
 *   node examples/cjs/scrapers/npm-registry.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("npm-registry", envConfig("npm-registry"));
  const res = await client.getPackage("wsper-js");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3148 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "name": "wsper-js",
    "description": "ESM toolkit for TypeScript and Node.js with scraper adapters, offline PNG cards, quiz datasets and board game engines.",
    "latestVersion": "0.4.1",
    "versions": [
      "0.1.0",
      "0.1.1",
      "0.1.1-wc1",
      "... (+21 item lainnya)"
    ],
    "maintainers": [
      {
        "username": "natz.ovn",
        "email": "natzsixnismynames@gmail.com"
      }
    ],
    "homepage": "https://github.com/Natz6N/scrapper#readme",
    "repository": "git+https://github.com/Natz6N/scrapper.git",
    "license": "GPL-3.0-only",
    "readme": "<p align=\"center\">\n  <img alt=\"wsper-js banner\" src=\"https://raw.githubusercontent.com/Natz6N/ovnstorage/e7b1a6e8523d765603c08616c94c65400fe2eff5/gallery/banner.jpg\" width=\"100%\" />\n</p>\n\n<div align=\"center\">\n\n[![npm](https://img.shields.io/npm/v/wsper-js?labe... (42696 chars)",
    "keywords": [
      "typescript",
      "scraper",
      "esm",
      "... (+5 item lainnya)"
    ],
    "createdAt": "2026-05-26T15:39:19.223Z",
    "updatedAt": "2026-12-29T09:10:26.016Z"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://registry.npmjs.org/wsper-js",
    "fetchedAt": "2026-12-29T09:59:28.311Z",
    "durationMs": 1007
  }
}
*/
