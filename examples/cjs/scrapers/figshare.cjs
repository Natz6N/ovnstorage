/**
 * Example Scraper: FigshareScraper (figshare)
 * Cara exec:
 *   node examples/cjs/scrapers/figshare.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("figshare", envConfig("figshare"));
  const res = await client.search("latest");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2623 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "figshare",
    "query": "latest",
    "items": [
      {
        "id": "35509480",
        "title": "Relational_Kinematics_and_Scaling_of_Update_Cost",
        "url": "https://figshare.com/articles/preprint/Relational_Kinematics_and_Scaling_of_Update_Cost/35509480",
        "description": "",
        "fields": {
          "tanggal": "2026-12-29T10:06:42Z",
          "tipe": "preprint",
          "doi": "10.6084/m9.figshare.35509480.v1"
        }
      },
      {
        "id": "35509499",
        "title": "Association between ChatGPT-assisted symptom checking and health anxiety among adults in the West Bank, Palestine: an analytical cross-sectional study",
        "url": "https://tandf.figshare.com/articles/journal_contribution/Association_between_ChatGPT-assisted_symptom_checking_and_health_anxiety_among_adults_in_the_West_Bank_Palestine_an_analytical_cross-sectional_study/35509499",
        "description": "",
        "fields": {
          "tanggal": "2026-12-29T10:06:04Z",
          "tipe": "journal contribution",
          "doi": "10.6084/m9.figshare.35509499.v1"
        }
      },
      {
        "id": "35509390",
        "title": "Crorebet Vs Crickso India Official Review 2027: Brand Credibility, Transparency and User Expectations",
        "url": "https://figshare.com/articles/journal_contribution/Untitled_Item/35509390",
        "description": "",
        "fields": {
          "tanggal": "2026-12-29T10:05:15Z",
          "tipe": "journal contribution",
          "doi": "10.6084/m9.figshare.35509390.v1"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.figshare.com/v2/articles?page_size=5",
    "fetchedAt": "2026-12-29T10:06:42.331Z",
    "durationMs": 1112
  }
}
*/
