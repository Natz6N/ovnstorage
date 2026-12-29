/**
 * Example Scraper: StalkScraper (stalk)
 * Cara exec:
 *   node examples/cjs/scrapers/stalk.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("stalk", envConfig("stalk"));
  const res = await client.getNpmPackage("wsper-js");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3027 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "title": "wsper-js",
    "language": "TypeScript",
    "publish": "2026-12-29T09:10:25.805Z",
    "readme": "<p align=\"center\">\n  <img alt=\"wsper-js banner\" src=\"https://raw.githubusercontent.com/Natz6N/ovnstorage/e7b1a6e8523d765603c08616c94c65400fe2eff5/gallery/banner.jpg\" width=\"100%\" />\n</p>\n\n<div align=\"center\">\n\n[![npm](https://img.shields.io/npm/v/wsper-js?labe... (2000 chars)",
    "explore": "23 files",
    "dependencies": "16",
    "dependents": "",
    "version_count": "24",
    "keywords": [
      "typescript",
      "scraper",
      "esm",
      "... (+5 item lainnya)"
    ],
    "install": "npm i wsper-js",
    "info": [
      {
        "type": "Version",
        "result": "0.4.1"
      },
      {
        "type": "License",
        "result": "GPL-3.0-only"
      },
      {
        "type": "Node",
        "result": "^22.20.0 || >=24.0.0"
      },
      "... (+4 item lainnya)"
    ],
    "collaborator": [
      {
        "name": "natz.ovn",
        "url": "https://www.npmjs.com/~natz.ovn"
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://registry.npmjs.org/wsper-js",
    "fetchedAt": "2026-12-29T09:59:54.944Z",
    "durationMs": 462
  }
}
*/
