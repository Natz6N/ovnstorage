/**
 * Example Scraper: FederalRegisterScraper (federal-register)
 * Cara exec:
 *   node examples/cjs/scrapers/federal-register.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("federal-register", envConfig("federal-register"));
  const res = await client.search("artificial intelligence");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3657 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "federal-register",
    "query": "artificial intelligence",
    "items": [
      {
        "id": "2026-10779",
        "title": "NIST Artificial Intelligence Consortium",
        "url": "https://www.federalregister.gov/documents/2026/05/29/2026-10779/nist-artificial-intelligence-consortium",
        "description": "The National Institute of Standards and Technology (NIST), an agency of the United States Department of Commerce, previously announced the formation of the Artificial Intelligence Safety Institute Consortium (\"AISIC\") through a publication dated November 2, 20... (1000 chars)",
        "fields": {
          "tanggal": "2026-05-29",
          "tipe": "Notice"
        }
      },
      {
        "id": "2026-13628",
        "title": "Policy Statement Concerning the Suppression of Accuracy in Artificial Intelligence Systems",
        "url": "https://www.federalregister.gov/documents/2026/07/07/2026-13628/policy-statement-concerning-the-suppression-of-accuracy-in-artificial-intelligence-systems",
        "description": "The Federal Trade Commission (\"Commission\") is proposing a policy statement regarding the application of the prohibition on deceptive acts or practices in section 5 of the Federal Trade Commission Act to companies that market artificial intelligence (\"AI\") sys... (265 chars)",
        "fields": {
          "tanggal": "2026-07-07",
          "tipe": "Notice"
        }
      },
      {
        "id": "2026-13928",
        "title": "Proposed Information Collection; ATUS Artificial Intelligence (AI) Questions",
        "url": "https://www.federalregister.gov/documents/2026/07/10/2026-13928/proposed-information-collection-atus-artificial-intelligence-ai-questions",
        "description": "The Department of Labor, as part of its continuing effort to reduce paperwork and respondent burden, conducts a pre-clearance consultation program to provide the general public and Federal agencies with an opportunity to comment on proposed and/or continuing c... (952 chars)",
        "fields": {
          "tanggal": "2026-07-10",
          "tipe": "Notice"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.federalregister.gov/api/v1/documents.json?conditions%5Bterm%5D=artificial%20intelligence&per_page=5",
    "fetchedAt": "2026-12-29T09:59:00.515Z",
    "durationMs": 1008
  }
}
*/
