/**
 * Example Scraper: VisualParadigmScraper (visual-paradigm)
 * Cara exec:
 *   node examples/cjs/scrapers/visual-paradigm.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  const { readOvnAsset } = wsper;
  const client = wsper.createScraper("visual-paradigm", envConfig("visual-paradigm"));
  const res = await client.enhance(readOvnAsset("ovnstorage:assets/background.jpg"));
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (6946 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "buffer": "keterangan ini valid coba sendiri jangan manja",
    "mimeType": "image/jpeg"
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://ai-services.visual-paradigm.com/api/super-resolution/file",
    "fetchedAt": "2026-12-29T10:00:12.020Z",
    "durationMs": 3788
  }
}
*/
