/**
 * Example Scraper: NugetScraper (nuget)
 * Cara exec:
 *   node examples/cjs/scrapers/nuget.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nuget", envConfig("nuget"));
  const res = await client.search("Newtonsoft.Json");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3172 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "nuget",
    "query": "Newtonsoft.Json",
    "items": [
      {
        "id": "Newtonsoft.Json",
        "title": "Newtonsoft.Json",
        "url": "https://www.nuget.org/packages/Newtonsoft.Json",
        "description": "Json.NET is a popular high-performance JSON framework for .NET",
        "fields": {
          "versi": "13.0.4",
          "unduhan": "10350188533"
        }
      },
      {
        "id": "Newtonsoft.Json.Bson",
        "title": "Newtonsoft.Json.Bson",
        "url": "https://www.nuget.org/packages/Newtonsoft.Json.Bson",
        "description": "Json.NET BSON adds support for reading and writing BSON",
        "fields": {
          "versi": "1.0.3",
          "unduhan": "1537425802"
        }
      },
      {
        "id": "Newtonsoft.Json.Schema",
        "title": "Newtonsoft.Json.Schema",
        "url": "https://www.nuget.org/packages/Newtonsoft.Json.Schema",
        "description": "Json.NET Schema is a complete and easy-to-use JSON Schema framework for .NET",
        "fields": {
          "versi": "4.0.2",
          "unduhan": "105606919"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://azuresearch-usnc.nuget.org/query?q=Newtonsoft.Json&take=5",
    "fetchedAt": "2026-12-29T09:59:29.480Z",
    "durationMs": 1188
  }
}
*/
