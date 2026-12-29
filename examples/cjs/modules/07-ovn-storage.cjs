/**
 * Example Modul: ovnstorage — Manifest SHA-256 & Resolver Aset Offline
 * Cara exec:
 *   node examples/cjs/modules/07-ovn-storage.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { readOvnManifest, ovnAssetExists, readOvnAsset, readOvnFont, readOvnJson } = await loadWsper();
  const manifest = readOvnManifest();
  const bg = readOvnAsset("ovnstorage:assets/background.jpg");
  const font = readOvnFont("display.ttf");
  const quiz = readOvnJson("games/quizzes/asahotak.json");
  console.log(formatOutput({
    totalManifestFiles: manifest.length,
    backgroundExists: ovnAssetExists("ovnstorage:assets/background.jpg"),
    backgroundImage: markImageResult(bg, "background.jpg"),
    displayFontBytes: font.length,
    asahotakCount: Array.isArray(quiz) ? quiz.length : 0,
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1433 ms)
{
  "totalManifestFiles": 59,
  "backgroundExists": true,
  "backgroundImage": "keterangan ini valid coba sendiri jangan manja",
  "displayFontBytes": 110884,
  "asahotakCount": 228
}
*/
