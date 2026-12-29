/**
 * Example Modul: number-country — Deteksi Negara dari Nomor Telepon
 * Cara exec:
 *   node examples/cjs/modules/13-number-country.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { getCountryFromPhoneNumber } = await loadWsper();
  console.log(formatOutput({
    indonesia: getCountryFromPhoneNumber("+6281234567890"),
    japan: getCountryFromPhoneNumber("+819012345678"),
    us: getCountryFromPhoneNumber("+14155552671"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1412 ms)
{
  "indonesia": "Indonesia",
  "japan": "Japan",
  "us": "United States/Canada"
}
*/
