/**
 * Example Scraper: NasaImagesScraper (nasa-images)
 * Cara exec:
 *   node examples/cjs/scrapers/nasa-images.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("nasa-images", envConfig("nasa-images"));
  const res = await client.search("nebula");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2916 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "source": "nasa-images",
    "query": "nebula",
    "items": [
      {
        "id": "PIA14417",
        "title": "Weighing in on the Dumbbell Nebula",
        "url": "https://images.nasa.gov/details/PIA14417",
        "description": "The Dumbbell nebula, also known as Messier 27, pumps out infrared light in this image from NASA Spitzer Space Telescope. Planetary nebulae are now known to be the remains of stars that once looked a lot like our sun.",
        "fields": {
          "tanggal": "2011-08-10T21:00:09Z",
          "pusat": "JPL"
        }
      },
      {
        "id": "PIA04216",
        "title": "Ant Nebula",
        "url": "https://images.nasa.gov/details/PIA04216",
        "description": "This image from NASA Hubble Space Telescope image of a celestial object called the Ant Nebula may shed new light on the future demise of our Sun.",
        "fields": {
          "tanggal": "1999-12-10T00:00:01Z",
          "pusat": "JPL"
        }
      },
      {
        "id": "GSFC_20171208_Archive_e001465",
        "title": "Planetary Nebula",
        "url": "https://images.nasa.gov/details/GSFC_20171208_Archive_e001465",
        "description": "This planetary nebula's simple, graceful appearance is thought to be due to perspective: our view from Earth looking straight into what is actually a barrel-shaped cloud of gas shrugged off by a dying central star. Hot blue gas near the energizing central star... (1000 chars)",
        "fields": {
          "tanggal": "2017-12-08T00:00:00Z",
          "pusat": "GSFC"
        }
      },
      "... (+2 item lainnya)"
    ]
  },
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://images-api.nasa.gov/search?q=nebula&media_type=image&page_size=5",
    "fetchedAt": "2026-12-29T09:59:26.494Z",
    "durationMs": 573
  }
}
*/
