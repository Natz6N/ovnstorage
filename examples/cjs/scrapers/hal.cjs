/**
 * Example Scraper: HalScraper (hal)
 * Cara exec:
 *   node examples/cjs/scrapers/hal.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hal", envConfig("hal"));
  const res = await client.search("quantum");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3545 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "hal",
    "query": "quantum",
    "items": [
      {
        "id": "5201603",
        "title": "Beyond Classical Security: Exploring the Landscape and the Effect of Artificial Intelligence in Quantum Cryptography",
        "url": "https://hal.science/hal-05201603v1",
        "description": "Quantum cryptography uses the properties of quantum mechanics to establish secure communication. In this paper, we at first summarize the concepts of qubits, superposition, entanglement, and the No-Cloning theorem and then we summarize quantum key distribution... (1000 chars)",
        "fields": {}
      },
      {
        "id": "4972086",
        "title": "Quantum Computing Threats to Cloud Data Warehousing: Future-proofing cloud-based data warehousing against quantum threats",
        "url": "https://hal.science/hal-04972086v1",
        "description": "The advent of quantum computing poses unprecedented challenges to the security of cloud-based data warehousing systems. This paper provides an in-depth exploration of the quantum threats that jeopardize the confidentiality and integrity of data stored in the c... (1000 chars)",
        "fields": {}
      },
      {
        "id": "2267125",
        "title": "Is instantaneous quantum Internet possible?",
        "url": "https://hal.science/hal-02161517v4",
        "description": "Instantaneous teleportation-the transmission and reconstruction over arbitrary distances of an unknown state without any type of disambiguation based on classical bits-is demonstrated, supporting the fact that instantaneous information transfer via an Einstein... (637 chars)",
        "fields": {}
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.archives-ouvertes.fr/search/?q=quantum&rows=5&wt=json&fl=title_s,uri_s,abstract_s,docid",
    "fetchedAt": "2026-12-29T09:59:08.450Z",
    "durationMs": 1045
  }
}
*/
