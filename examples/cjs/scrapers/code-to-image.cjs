/**
 * Example Scraper: CodeToImageScraper (code-to-image)
 * Cara exec:
 *   node examples/cjs/scrapers/code-to-image.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("code-to-image", envConfig("code-to-image"));
  const res = await client.generateImage("console.log('wsper-js');", { language: "javascript" });
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1945 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "buffer": "keterangan ini valid coba sendiri jangan manja",
    "width": 464,
    "height": 147,
    "format": "png",
    "mimeType": "image/png",
    "length": 6408
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.code-to-image-generator.com/create",
    "fetchedAt": "2026-12-29T10:06:29.104Z",
    "durationMs": 47
  }
}
*/
