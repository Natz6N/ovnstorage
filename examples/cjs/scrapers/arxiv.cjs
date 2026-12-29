/**
 * Example Scraper: ArxivScraper (arxiv)
 * Cara exec:
 *   node examples/cjs/scrapers/arxiv.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("arxiv", envConfig("arxiv"));
  const res = await client.searchPapers("transformer attention", { maxResults: 2 });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4215 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "totalResults": 276288,
    "startIndex": 0,
    "itemsPerPage": 2,
    "papers": [
      {
        "id": "http://arxiv.org/abs/2209.15001v3",
        "arxivId": "2209.15001v3",
        "title": "Dilated Neighborhood Attention Transformer",
        "summary": "Transformers are quickly becoming one of the most heavily applied deep learning architectures across modalities, domains, and tasks. In vision, on top of ongoing efforts into plain transformers, hierarchical transformers have also gained significant attention,... (1840 chars)",
        "authors": [
          "[MaxDepth]",
          "[MaxDepth]"
        ],
        "published": "2022-09-29T17:57:08Z",
        "updated": "2023-01-16T18:58:58Z",
        "comment": "Large results were updated according to the new checkpoint. We open-source our project at https://github.com/SHI-Labs/Neighborhood-Attention-Transformer",
        "primaryCategory": "cs.CV",
        "categories": [
          "cs.CV",
          "cs.AI",
          "cs.LG"
        ],
        "pdfUrl": "https://arxiv.org/pdf/2209.15001v3",
        "entryUrl": "http://arxiv.org/abs/2209.15001v3"
      },
      {
        "id": "http://arxiv.org/abs/2605.26355v1",
        "arxivId": "2605.26355v1",
        "title": "Energy-Gated Attention and Wavelet Positional Encoding: Complementary Inductive Biases for Transformer Attention",
        "summary": "Standard transformer attention computes pairwise token similarity but treats all tokens as equally salient and all positions as equally local, regardless of the informational structure of the input. We identify two complementary inductive biases that standard ... (1890 chars)",
        "authors": [
          "[MaxDepth]"
        ],
        "published": "2026-05-25T22:04:31Z",
        "updated": "2026-05-25T22:04:31Z",
        "comment": "10 pages, 1 figure, 3 tables. Part 2 of a five-paper series on spectral methods in transformer attention. Code: https://github.com/AthanasiosZeris/energy-gated-attention",
        "primaryCategory": "cs.LG",
        "categories": [
          "cs.LG",
          "cs.CL",
          "eess.SP"
        ],
        "pdfUrl": "https://arxiv.org/pdf/2605.26355v1",
        "entryUrl": "http://arxiv.org/abs/2605.26355v1"
      }
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "http://export.arxiv.org/api/query?search_query=all%3Atransformer+attention&start=0&max_results=2&sortBy=relevance&sortOrder=descending",
    "fetchedAt": "2026-12-29T09:58:40.043Z",
    "durationMs": 1774
  }
}
*/
