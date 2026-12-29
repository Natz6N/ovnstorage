/**
 * Example Scraper: CveScraper (cve)
 * Cara exec:
 *   node examples/cjs/scrapers/cve.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("cve", envConfig("cve"));
  const res = await client.search("CVE-2024-3094");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3437 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "cve",
    "query": "CVE-2024-3094",
    "items": [
      {
        "id": "CVE-2024-3094",
        "title": "CVE-2024-3094",
        "url": "https://www.cve.org/CVERecord?id=CVE-2024-3094",
        "description": "Xz: malicious code in distributed source",
        "fields": {
          "state": "PUBLISHED",
          "description": "Malicious code was discovered in the upstream tarballs of xz, starting with version 5.6.0. Through a series of complex obfuscations, the liblzma build process extracts a prebuilt object file from a disguised test file existing in the source code, whi",
          "published": "2024-03-29T16:51:12.588Z"
        }
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://cveawg.mitre.org/api/cve/CVE-2024-3094",
    "fetchedAt": "2026-12-29T10:06:31.359Z",
    "durationMs": 1191
  }
}
*/
