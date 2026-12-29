/**
 * Example Scraper: JadwalTvScraper (jadwal-tv)
 * Cara exec:
 *   node examples/cjs/scrapers/jadwal-tv.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("jadwal-tv", envConfig("jadwal-tv"));
  const res = await client.listChannels();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2110 ms)
[
  {
    "name": "ANTV",
    "slug": "antv"
  },
  {
    "name": "GTV",
    "slug": "gtv"
  },
  {
    "name": "Indosiar",
    "slug": "indosiar"
  },
  "... (+14 item lainnya)"
]
*/
