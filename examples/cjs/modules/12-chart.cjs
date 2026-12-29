/**
 * Example Modul: chart — Generate Chart & Analytics Stat Image
 * Cara exec:
 *   node examples/cjs/modules/12-chart.cjs
 */
"use strict";

const { loadWsper, loadEnv, formatOutput, markImageResult } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const { generateChartImage, getAnalyticsChartModels } = await loadWsper();
  const png = await generateChartImage({
    type: "bar",
    title: "Aktivitas Mingguan Oblivinx",
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum"],
    datasets: [{ label: "Perintah", data: [120, 190, 150, 240, 310] }],
  });
  console.log(formatOutput({
    availableModels: getAnalyticsChartModels().slice(0, 5),
    chartImage: markImageResult(png, "chartImage"),
  }));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (1444 ms)
{
  "availableModels": [
    {
      "id": "vintage-poster",
      "label": "Vintage Poster",
      "variant": "poster",
      "monthlyChart": "smooth-line",
      "weeklyChart": "bubbles",
      "showAnnotations": true,
      "showLegend": true,
      "showTexture": true
    },
    {
      "id": "modern-dashboard",
      "label": "Modern Dashboard",
      "variant": "dashboard",
      "monthlyChart": "area",
      "weeklyChart": "stacked-bars",
      "showAnnotations": false,
      "showLegend": true,
      "showTexture": false,
      "theme": {
        "background": "#f4f7fb",
        "surface": "#ffffff",
        "ink": "#182230",
        "mutedInk": "#667085",
        "groupLine": "#2563eb",
        "userLine": "#16a34a",
        "groupFill": "rgba(37, 99, 235, 0.13)",
        "userFill": "rgba(22, 163, 74, 0.14)",
        "grid": "rgba(24, 34, 48, 0.12)",
        "accent": "#f59e0b"
      }
    },
    {
      "id": "minimal-report",
      "label": "Minimal Report",
      "variant": "minimal",
      "monthlyChart": "grouped-bars",
      "weeklyChart": "radial-bars",
      "showAnnotations": false,
      "showLegend": true,
      "showTexture": false,
      "theme": {
        "background": "#fafafa",
        "surface": "#ffffff",
        "ink": "#171717",
        "mutedInk": "#737373",
        "groupLine": "#dc2626",
        "userLine": "#0891b2",
        "groupFill": "rgba(220, 38, 38, 0.16)",
        "userFill": "rgba(8, 145, 178, 0.16)",
        "grid": "rgba(23, 23, 23, 0.1)",
        "accent": "#ca8a04"
      }
    },
    "... (+2 item lainnya)"
  ],
  "chartImage": "keterangan ini valid coba sendiri jangan manja"
}
*/
