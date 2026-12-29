/**
 * Example Scraper: SatuDataScraper (satu-data)
 * Cara exec:
 *   node examples/cjs/scrapers/satu-data.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("satu-data", envConfig("satu-data"));
  const res = await client.search("pendidikan");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3811 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "satu-data",
    "query": "pendidikan",
    "items": [
      {
        "id": "/dataset/dataset/tingkat-penyelesaian-pendidikan-jenjang-sma-sederajat-52338",
        "title": "Tingkat Penyelesaian Pendidikan Jenjang SMA Sederajat",
        "url": "https://data.go.id/dataset/dataset/tingkat-penyelesaian-pendidikan-jenjang-sma-sederajat-52338",
        "description": "Indikator ini mengukur persentase anak dan remaja yang berhasil menyelesaikan jenjang pendidikan yang sesuai dengan rentang usianya. Rentang usia yang termasuk dalam perhitungan ini adalah antara 1 sampai dengan 3 tahun sejak usia kelulusan jenjang pendidikan ... (886 chars)",
        "fields": {}
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://data.go.id/",
    "fetchedAt": "2026-12-29T09:59:50.903Z",
    "durationMs": 1039
  }
}
*/
