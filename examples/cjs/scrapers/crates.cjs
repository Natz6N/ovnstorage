/**
 * Example Scraper: CratesScraper (crates)
 * Cara exec:
 *   node examples/cjs/scrapers/crates.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("crates", envConfig("crates"));
  const res = await client.search("serde");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3597 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "crates",
    "query": "serde",
    "items": [
      {
        "id": "serde",
        "title": "serde",
        "url": "https://crates.io/crates/serde",
        "description": "A generic serialization/deserialization framework",
        "fields": {
          "versi": "1.0.230",
          "unduhan": "2043834385"
        }
      },
      {
        "id": "serde-saphyr",
        "title": "serde-saphyr",
        "url": "https://crates.io/crates/serde-saphyr",
        "description": "YAML (de)serializer for Serde, emphasizing panic-free parsing, fast builds and good error reporting. Supports properties, include, tag and comment capture",
        "fields": {
          "versi": "3.2.0",
          "unduhan": "37920339"
        }
      },
      {
        "id": "clickhouse",
        "title": "clickhouse",
        "url": "https://crates.io/crates/clickhouse",
        "description": "Official Rust client for ClickHouse DB",
        "fields": {
          "versi": "0.15.3",
          "unduhan": "20119642"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://crates.io/api/v1/crates?q=serde&per_page=5",
    "fetchedAt": "2026-12-29T09:58:47.010Z",
    "durationMs": 734
  }
}
*/
