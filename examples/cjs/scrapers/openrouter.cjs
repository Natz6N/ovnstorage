/**
 * Example Scraper: OpenRouterScraper (openrouter)
 * Cara exec:
 *   node examples/cjs/scrapers/openrouter.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("openrouter", envConfig("openrouter"));
  const res = await client.search("gemini");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2375 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "openrouter",
    "query": "gemini",
    "items": [
      {
        "id": "~google/gemini-helium-latest",
        "title": "Google: Gemini Helium Latest",
        "url": "https://openrouter.ai/~google/gemini-helium-latest",
        "description": "This model always redirects to the latest model in the Gemini Helium family.",
        "fields": {
          "contextLength": "1048576",
          "promptUsdPerToken": "[REDACTED]",
          "completionUsdPerToken": "[REDACTED]"
        }
      },
      {
        "id": "google/gemini-helium",
        "title": "Google: Gemini Helium",
        "url": "https://openrouter.ai/google/gemini-helium",
        "description": "Gemini Helium is Google’s successor to Gemini Hydrogen. It accepts text, images, audio, PDFs and video and generates text. It supports reasoning, function calling, JSON Schema outputs and Google Search.",
        "fields": {
          "contextLength": "1048576",
          "promptUsdPerToken": "[REDACTED]",
          "completionUsdPerToken": "[REDACTED]"
        }
      },
      {
        "id": "google/gemini-helium:batch",
        "title": "Google: Gemini Helium (batch)",
        "url": "https://openrouter.ai/google/gemini-helium%3Abatch",
        "description": "Gemini Helium is Google’s successor to Gemini Hydrogen. It accepts text, images, audio, PDFs and video and generates text. It supports reasoning, function calling, JSON Schema outputs and Google Search.",
        "fields": {
          "contextLength": "1048576",
          "promptUsdPerToken": "[REDACTED]",
          "completionUsdPerToken": "[REDACTED]"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://openrouter.ai/api/v1/models",
    "fetchedAt": "2026-12-29T09:59:34.605Z",
    "durationMs": 385
  }
}
*/
