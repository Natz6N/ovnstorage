/**
 * Example Modul: ovnCards — Welcome (1 User & Banyak User Grid) + Goodbye
 * Cara exec:
 *   node examples/cjs/modules/01-ovn-cards-welcome.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnCards, readOvnAsset } = await loadWsper();
  try {
    const avatar = readOvnAsset("ovnstorage:assets/background.jpg");
    const welcomeSingle = await ovnCards.welcome({
      groupName: "Komunitas Oblivinx",
      memberLabel: "@Natz",
      message: "Selamat datang di grup Oblivinx!",
      memberCount: 152,
      avatar,
    });
    const welcomeMany = await ovnCards.welcome({
      groupName: "Komunitas Oblivinx",
      members: [
        { name: "Budi", avatar }, { name: "Sari" }, { name: "Andi" }, { name: "Dewi" }, { name: "Rizky" },
        { name: "Putri" }, { name: "Agus" }, { name: "Nadia" }, { name: "Fajar" }, { name: "Intan" },
      ],
      memberCount: 162,
    });
    const goodbye = await ovnCards.goodbye({
      groupName: "Komunitas Oblivinx",
      memberLabel: "@MantanMember",
      message: "Sampai jumpa lagi!",
      memberCount: 161,
    });
    console.log(formatOutput({
      welcomeSingle: markImageResult(welcomeSingle, "welcomeSingle"),
      welcomeMany: markImageResult(welcomeMany, "welcomeMany"),
      goodbye: markImageResult(goodbye, "goodbye"),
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
Status: OK (3336 ms)
{
  "welcomeSingle": "keterangan ini valid coba sendiri jangan manja",
  "welcomeMany": "keterangan ini valid coba sendiri jangan manja",
  "goodbye": "keterangan ini valid coba sendiri jangan manja"
}
*/
