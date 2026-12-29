/**
 * Example Scraper: RubyGemsScraper (rubygems)
 * Cara exec:
 *   node examples/cjs/scrapers/rubygems.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("rubygems", envConfig("rubygems"));
  const res = await client.search("rails");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4865 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "rubygems",
    "query": "rails",
    "items": [
      {
        "id": "rails",
        "title": "rails",
        "url": "https://rubygems.org/gems/rails",
        "description": "Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by favoring convention over configuration.",
        "fields": {
          "versi": "8.1.4.1",
          "unduhan": "838619486"
        }
      },
      {
        "id": "rails-i18n",
        "title": "rails-i18n",
        "url": "https://rubygems.org/gems/rails-i18n",
        "description": "A set of common locale data and translations to internationalize and/or localize your Rails applications.",
        "fields": {
          "versi": "8.1.2",
          "unduhan": "151883544"
        }
      },
      {
        "id": "rails-html-sanitizer",
        "title": "rails-html-sanitizer",
        "url": "https://rubygems.org/gems/rails-html-sanitizer",
        "description": "HTML sanitization for Rails applications",
        "fields": {
          "versi": "1.7.2",
          "unduhan": "757622637"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://rubygems.org/api/v1/search.json?query=rails",
    "fetchedAt": "2026-12-29T09:59:48.699Z",
    "durationMs": 1174
  }
}
*/
