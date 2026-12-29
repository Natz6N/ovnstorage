/**
 * Example Scraper: EuropePmcScraper (europe-pmc)
 * Cara exec:
 *   node examples/cjs/scrapers/europe-pmc.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("europe-pmc", envConfig("europe-pmc"));
  const res = await client.searchArticles("CRISPR");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5701 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "hitCount": 247401,
    "nextCursorMark": "AoIIQB2D0yg1NzIxMzM1OQ==",
    "articles": [
      {
        "id": "42888301",
        "source": "MED",
        "pmid": "42888301",
        "doi": "10.1007/10_2026_363",
        "title": "Synthetic Biology Tools and Strategies for Microbial Cell Factory Construction.",
        "authorString": "Jiang J, Zhang X, Zhang L, Tan GY.",
        "pubYear": "2027",
        "abstractText": "Microbial cell factories have emerged as important platforms for the sustainable production of fuels, chemicals, pharmaceuticals, and other value-added bioproducts. Synthetic biology provides a systematic engineering framework for their construction and optimi... (1494 chars)",
        "isOpenAccess": false,
        "citedByCount": 0,
        "hasReferences": false,
        "hasTextMinedTerms": true,
        "hasDbCrossReferences": false
      },
      {
        "id": "42771304",
        "source": "MED",
        "pmid": "42771304",
        "doi": "10.1007/978-1-0716-5547-4_1",
        "title": "CRISPR/Cas Systems: Biological Basis and Genome Editing Applications.",
        "authorString": "Cakiroglu E, Senturk S.",
        "pubYear": "2027",
        "abstractText": "Clustered regularly interspaced short palindromic repeats (CRISPR) and associated (Cas) systems have revolutionized the field of genome engineering by providing versatile, efficient, and programmable tools for precise genetic manipulation. Originally identifie... (1804 chars)",
        "isOpenAccess": false,
        "citedByCount": 0,
        "hasReferences": true,
        "hasTextMinedTerms": true,
        "hasDbCrossReferences": false
      },
      {
        "id": "42879020",
        "source": "MED",
        "pmid": "42879020",
        "doi": "10.1007/978-1-0716-5587-0_15",
        "title": "Genetic and Epigenetic Manipulation Using CRISPR Techniques in Ewing Sarcoma.",
        "authorString": "Knott MML, Li J.",
        "pubYear": "2027",
        "abstractText": "CRISPR-based technologies have transformed experimental biology by enabling precise, efficient, and programmable manipulation of the genome and epigenome. This chapter provides a comprehensive and practical guide to genetic and epigenetic editing using CRISPR ... (1809 chars)",
        "isOpenAccess": false,
        "citedByCount": 0,
        "hasReferences": true,
        "hasTextMinedTerms": true,
        "hasDbCrossReferences": false
      },
      "... (+22 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "htt
... (dipotong, total 2781 karakter)
*/
