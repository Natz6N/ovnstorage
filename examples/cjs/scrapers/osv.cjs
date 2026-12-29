/**
 * Example Scraper: OsvScraper (osv)
 * Cara exec:
 *   node examples/cjs/scrapers/osv.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("osv", envConfig("osv"));
  const res = await client.queryPackage({ ecosystem: "npm", name: "lodash" });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3669 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "vulns": [
      {
        "id": "GHSA-29mw-wpgm-hmr9",
        "summary": "Regular Expression Denial of Service (ReDoS) in lodash",
        "details": "All versions of package lodash prior to 4.17.21 are vulnerable to Regular Expression Denial of Service (ReDoS) via the `toNumber`, `trim` and `trimEnd` functions. \n\nSteps to reproduce (provided by reporter Liyuan Chen):\n```js\nvar lo = require('lodash');\n\nfunct... (763 chars)",
        "aliases": [
          "CVE-2020-28500"
        ],
        "modified": "2025-09-29T21:12:31.102523Z",
        "published": "2022-01-06T20:30:46Z",
        "databaseSpecific": {
          "severity": "MODERATE",
          "github_reviewed": true,
          "github_reviewed_at": "2021-03-19T22:45:28Z",
          "nvd_published_at": "2021-02-15T11:15:00Z",
          "cwe_ids": "[MaxDepth]"
        },
        "affected": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+2 item lainnya)"
        ]
      },
      {
        "id": "GHSA-35jh-r3h4-6jhm",
        "summary": "Command Injection in lodash",
        "details": "`lodash` versions prior to 4.17.21 are vulnerable to Command Injection via the template function.",
        "aliases": [
          "CVE-2021-23337"
        ],
        "modified": "2026-10-17T02:55:38.085813876Z",
        "published": "2021-05-06T16:05:51Z",
        "databaseSpecific": {
          "severity": "HIGH",
          "github_reviewed": true,
          "github_reviewed_at": "2021-03-31T23:59:26Z",
          "nvd_published_at": "2021-02-15T13:15:00Z",
          "cwe_ids": "[MaxDepth]"
        },
        "affected": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+2 item lainnya)"
        ]
      },
      {
        "id": "GHSA-4xc9-xhrj-v574",
        "summary": "Prototype Pollution in lodash",
        "details": "Versions of `lodash` before 4.17.11 are vulnerable to prototype pollution. \n\nThe vulnerable functions are 'defaultsDeep', 'merge', and 'mergeWith' which allow a malicious user to modify the prototype of `Object` via `{constructor: {prototype: {...}}}` causing ... (403 chars)",
        "aliases": [
          "CVE-2018-16487"
        ],
        "modified": "2025-08-12T21:55:35.778975Z",
        "published": "2019-02-07T18:16:48Z",
        "databaseSpecific": {
          "severity": "HIGH",
          "github_reviewed": true,
          "github_reviewed_at": "2020-06-16T20:59:41Z",
          "nvd_published_at": null,
          "cwe_ids": "[MaxDepth]"
        },

... (dipotong, total 2903 karakter)
*/
