/**
 * Example Modul: ovnCards — Ping / System Pulse + OvnLatencyTracker
 * Cara exec:
 *   node examples/cjs/modules/02-ovn-cards-ping.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { ovnCards, OvnLatencyTracker } = await loadWsper();
  try {
    const tracker = new OvnLatencyTracker(24);
    for (const ms of [58, 49, 63, 72, 44, 51, 47, 55, 42]) tracker.push(ms);
    const pingPng = await ovnCards.ping({
      ping: 42,
      history: tracker.snapshot(),
      ramPct: 44.2,
      ramUsed: 7.1 * 1024 ** 3,
      ramTotal: 16 * 1024 ** 3,
      diskPct: 62.5,
      diskUsed: 156 * 1024 ** 3,
      diskTotal: 250 * 1024 ** 3,
      uptime: "2h 11j 05m",
      users: 980,
    });
    console.log(formatOutput({
      samples: tracker.snapshot(),
      pingCard: markImageResult(pingPng, "pingCard"),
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
Status: OK (2524 ms)
{
  "samples": [
    58,
    49,
    63,
    "... (+6 item lainnya)"
  ],
  "pingCard": "keterangan ini valid coba sendiri jangan manja"
}
*/
