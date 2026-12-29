/**
 * Example Scraper: HuggingFaceScraper (huggingface)
 * Cara exec:
 *   node examples/cjs/scrapers/huggingface.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("huggingface", envConfig("huggingface"));
  const res = await client.searchModels("bert");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3530 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [
    {
      "id": "google-bert/bert-base-uncased",
      "author": "google-bert",
      "pipelineTag": "fill-mask",
      "downloads": 28452872,
      "likes": 2874,
      "private": false,
      "gated": false,
      "tags": [
        "transformers",
        "pytorch",
        "tf",
        "... (+17 item lainnya)"
      ],
      "libraryName": "transformers",
      "lastModified": "2022-03-02T23:29:04.000Z"
    },
    {
      "id": "google-bert/bert-base-cased",
      "author": "google-bert",
      "pipelineTag": "fill-mask",
      "downloads": 2545696,
      "likes": 413,
      "private": false,
      "gated": false,
      "tags": [
        "transformers",
        "pytorch",
        "tf",
        "... (+14 item lainnya)"
      ],
      "libraryName": "transformers",
      "lastModified": "2022-03-02T23:29:04.000Z"
    },
    {
      "id": "aubmindlab/bert-base-arabertv02",
      "author": "aubmindlab",
      "pipelineTag": "fill-mask",
      "downloads": 553961,
      "likes": 55,
      "private": false,
      "gated": false,
      "tags": [
        "transformers",
        "pytorch",
        "tf",
        "... (+14 item lainnya)"
      ],
      "libraryName": "transformers",
      "lastModified": "2022-03-02T23:29:05.000Z"
    },
    "... (+17 item lainnya)"
  ],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://huggingface.co/api/models?search=bert&limit=20",
    "fetchedAt": "2026-12-29T09:59:11.983Z",
    "durationMs": 877
  }
}
*/
