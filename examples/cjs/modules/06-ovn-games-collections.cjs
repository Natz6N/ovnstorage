/**
 * Example Modul: ovnGames — Koleksi Offline Prompt, Islami, dan Primbon
 * Cara exec:
 *   node examples/cjs/modules/06-ovn-games-collections.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnGames, OVN_PROMPT_DATASETS, OVN_ISLAMI_DATASETS, OVN_PRIMBON_DATASETS } = await loadWsper();
  const truth = ovnGames.readPromptDataset("truth");
  const doa = ovnGames.readIslamiDataset("doaharian");
  const zodiak = ovnGames.readPrimbonDataset("zodiak");
  console.log(formatOutput({
    promptKeys: OVN_PROMPT_DATASETS,
    islamiKeys: OVN_ISLAMI_DATASETS,
    primbonKeys: OVN_PRIMBON_DATASETS,
    sampleCounts: {
      truth: Array.isArray(truth) ? truth.length : Object.keys(truth || {}).length,
      doaharian: Array.isArray(doa) ? doa.length : Object.keys(doa || {}).length,
      zodiak: Array.isArray(zodiak) ? zodiak.length : Object.keys(zodiak || {}).length,
    },
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1411 ms)
{
  "promptKeys": [
    "bucin",
    "dare",
    "truth",
    "... (+2 item lainnya)"
  ],
  "islamiKeys": [
    "asmaulhusna",
    "bacaansholat",
    "doaharian",
    "... (+4 item lainnya)"
  ],
  "primbonKeys": [
    "artimimpi",
    "zodiak"
  ],
  "sampleCounts": {
    "truth": 61,
    "doaharian": 31,
    "zodiak": 12
  }
}
*/
