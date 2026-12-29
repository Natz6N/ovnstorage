/**
 * Example Scraper: SemanticScholarScraper (semantic-scholar)
 * Cara exec:
 *   node examples/cjs/scrapers/semantic-scholar.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("semantic-scholar", envConfig("semantic-scholar"));
  const res = await client.searchPapers("attention is all you need", { limit: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6099 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "total": 7679,
    "offset": 0,
    "next": 2,
    "data": [
      {
        "paperId": "204e3073870fae3d05bcbc2f6a8e263d9b72e776",
        "title": "Attention is All you Need",
        "abstract": "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks in an encoder-decoder configuration. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simp... (1136 chars)",
        "year": 2017,
        "venue": "Neural Information Processing Systems",
        "publicationDate": "2017-06-12",
        "authors": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+5 item lainnya)"
        ],
        "citationCount": 212827,
        "referenceCount": 41,
        "influentialCitationCount": 22185,
        "isOpenAccess": true,
        "openAccessPdfUrl": "https://arxiv.org/pdf/1706.03762",
        "fieldsOfStudy": [
          "Computer Science"
        ],
        "url": "https://www.semanticscholar.org/paper/204e3073870fae3d05bcbc2f6a8e263d9b72e776",
        "doi": "10.48550/arXiv.1706.03762",
        "corpusId": 13756489
      },
      {
        "paperId": "51c9d4d2f50ac5707c1f889aa97f08350d549132",
        "title": "Attention Is All You Need In Speech Separation",
        "abstract": "Recurrent Neural Networks (RNNs) have long been the dominant architecture in sequence-to-sequence learning. RNNs, however, are inherently sequential models that do not allow parallelization of their computations. Transformers are emerging as a natural alternat... (1076 chars)",
        "year": 2020,
        "venue": "IEEE International Conference on Acoustics, Speech, and Signal Processing",
        "publicationDate": "2020-10-25",
        "authors": [
          "[MaxDepth]",
          "[MaxDepth]",
          "[MaxDepth]",
          "... (+2 item lainnya)"
        ],
        "citationCount": 879,
        "referenceCount": 33,
        "influentialCitationCount": 104,
        "isOpenAccess": true,
        "openAccessPdfUrl": "https://arxiv.org/pdf/2010.13154",
        "fieldsOfStudy": [
          "Computer Science",
          "Engineering"
        ],
        "url": "https://www.semanticscholar.org/paper/51c9d4d2f50ac5707c1f889aa97f08350d549132",
        "doi": "10.1109/ICASSP39728.2021.9413901",
        "corpusId": 225068152
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://api.semanticscholar.org/graph/v1/paper/search?query=attention+is+all+
... (dipotong, total 2874 karakter)
*/
