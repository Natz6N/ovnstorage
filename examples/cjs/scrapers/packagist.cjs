/**
 * Example Scraper: PackagistScraper (packagist)
 * Cara exec:
 *   node examples/cjs/scrapers/packagist.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("packagist", envConfig("packagist"));
  const res = await client.searchPackages("laravel");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2030 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "total": 99944,
    "results": [
      {
        "name": "laravel/framework",
        "description": "The Laravel Framework.",
        "url": "https://packagist.org/packages/laravel/framework",
        "repository": "https://github.com/laravel/framework",
        "downloads": 671963999,
        "favers": 35923
      },
      {
        "name": "livewire/livewire",
        "description": "A front-end framework for Laravel.",
        "url": "https://packagist.org/packages/livewire/livewire",
        "repository": "https://github.com/livewire/livewire",
        "downloads": 145104458,
        "favers": 23611
      },
      {
        "name": "spatie/laravel-permission",
        "description": "Permission handling for Laravel 12 and up",
        "url": "https://packagist.org/packages/spatie/laravel-permission",
        "repository": "https://github.com/spatie/laravel-permission",
        "downloads": 151649649,
        "favers": 13159
      },
      "... (+12 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://packagist.org/search.json?q=laravel&page=1&per_page=15",
    "fetchedAt": "2026-12-29T10:07:16.532Z",
    "durationMs": 920
  }
}
*/
