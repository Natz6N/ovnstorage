/**
 * Example Scraper: InspireHepScraper (inspirehep)
 * Cara exec:
 *   node examples/cjs/scrapers/inspirehep.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("inspirehep", envConfig("inspirehep"));
  const res = await client.search("higgs");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4297 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "inspirehep",
    "query": "higgs",
    "items": [
      {
        "id": "2181837",
        "title": "Study of $HZZ$ anomalous couplings by angular differential cross sections",
        "url": "https://inspirehep.net/literature/2181837",
        "description": "Being one of the golden channels for precise measurement of Higgs properties, the process $gg \\to H\\to ZZ \\rightarrow 4l$ provides an opportunity to detect the anomalous $HZZ$ couplings in searching of new physics beyond the Standard Model. In this paper, we a... (811 chars)",
        "fields": {}
      },
      {
        "id": "339375",
        "title": "Search for SUSY Higgs bosons at future hadron colliders",
        "url": "https://inspirehep.net/literature/339375",
        "description": "",
        "fields": {}
      },
      {
        "id": "1366050",
        "title": "From the Higgs to the top: Couplings and Rare Decays",
        "url": "https://inspirehep.net/literature/1366050",
        "description": "Within the Standard Model the Higgs couplings to fermions and gauge bosons, as function of the particle mass, are predicted to lay on a single line. However, new patterns appear in multi-Higgs models that employ the Froggart-Nielsen mechanism, where the diagon... (632 chars)",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://inspirehep.net/api/literature?q=higgs&size=5",
    "fetchedAt": "2026-12-29T09:59:15.396Z",
    "durationMs": 1834
  }
}
*/
