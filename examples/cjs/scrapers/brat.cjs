/**
 * Example Scraper: BratGenerator (brat)
 * Cara exec:
 *   node examples/cjs/scrapers/brat.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { bratGenerator } = await loadWsper();
  const out = await bratGenerator.generateTextSticker("wsper-js");
  const buf = out.assets[0].buffer;
  console.log(formatOutput({
    ok: true,
    mime: out.assets[0].mime,
    sticker: markImageResult(buf, "brat.webp"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5900 ms)
{
  "ok": true,
  "mime": "image/webp",
  "sticker": "keterangan ini valid coba sendiri jangan manja"
}
*/
