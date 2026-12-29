/**
 * Example Scraper: JsonYamlScraper (jsonyaml)
 * Cara exec:
 *   node examples/cjs/scrapers/jsonyaml.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("jsonyaml", envConfig("jsonyaml"));
  const res = await client.jsonToYaml({ app: "wsper-js", version: "0.4.0" });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2160 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "format": "yaml",
    "text": "app: wsper-js\nversion: 0.4.0",
    "data": {
      "app": "wsper-js",
      "version": "0.4.0"
    },
    "length": 28
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "local://jsonyaml/json-to-yaml",
    "fetchedAt": "2026-12-29T09:59:17.553Z",
    "durationMs": 6
  }
}
*/
