/**
 * Example Modul: ovnCards — Kartu Member / Profil (1000x630)
 * Cara exec:
 *   node examples/cjs/modules/03-ovn-cards-member.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnCards, readOvnAsset } = await loadWsper();
  try {
    const avatar = readOvnAsset("ovnstorage:assets/background.jpg");
    const memberPng = await ovnCards.member({
      nama: "Budi Santoso",
      umur: 21,
      kota: "Jakarta",
      gender: "Laki-laki",
      credits: 250,
      avatar,
    });
    console.log(formatOutput({
      memberCard: markImageResult(memberPng, "memberCard"),
    }));
  } finally {
    await ovnCards.closeBrowser();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2457 ms)
{
  "memberCard": "keterangan ini valid coba sendiri jangan manja"
}
*/
