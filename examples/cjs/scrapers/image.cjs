/**
 * Example Scraper: ImageScraper (image)
 * Cara exec:
 *   node examples/cjs/scrapers/image.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("image", envConfig("image"));
  const res = await client.safebooru("cat", 1, 3);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2508 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "site": "safebooru",
    "posts": [
      {
        "id": 7386537,
        "thumbnail": "https://safebooru.org/thumbnails/1118/thumbnail_f3554074a25b17b392085d4bd58d0213.jpg",
        "contentUrl": "https://safebooru.org/images/1118/f3554074a25b17b392085d4bd58d0213.jpeg",
        "sampleUrl": "https://safebooru.org/samples/1118/sample_f3554074a25b17b392085d4bd58d0213.jpg",
        "score": 0,
        "uploader": "ossyfad84",
        "tags": [
          "2d",
          "adorable",
          "animal",
          "... (+20 item lainnya)"
        ],
        "rating": "safe",
        "md5": "f3554074a25b17b392085d4bd58d0213",
        "width": 1080,
        "height": 1080,
        "sourceUrl": "[REDACTED]goto?url=CAESbQHEIkXXasI35nyZZlYHnRmi_-vtKXasGMEDXrzLG-r6t-3l5A0PiSDr_2fFVNQMBZv4VNASuWW487Q9tj8PIPG9WN9ZLhRzzdD_qD3Sp4B1o1rr-YR9TdaR1NwwAWWpYx6lrvq7wDutb_30GQ4",
        "createdAt": "Sun Dec 06 20:33:18 +0100 2026"
      },
      {
        "id": 7383497,
        "thumbnail": "https://safebooru.org/thumbnails/1118/thumbnail_1c76f633ef4a24549d2cd89afd6d7337.jpg",
        "contentUrl": "https://safebooru.org/images/1118/1c76f633ef4a24549d2cd89afd6d7337.png",
        "sampleUrl": "https://safebooru.org/samples/1118/sample_1c76f633ef4a24549d2cd89afd6d7337.jpg",
        "score": 4,
        "uploader": "randomuser",
        "tags": [
          "!",
          "2026",
          "2boys",
          "... (+58 item lainnya)"
        ],
        "rating": "safe",
        "md5": "1c76f633ef4a24549d2cd89afd6d7337",
        "width": 3000,
        "height": 4000,
        "sourceUrl": "https://bsky.app/profile/did:plc:fb6enjz6lupnlmcrexxkzzu7/post/3mvuyzgdzac2s https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:fb6enjz6lupnlmcrexxkzzu7/bafkreigd26wymsvmphebdudi7q4od47bdjrh74tibitkaopgkcyt3jvai4@png https://x.com/konvalia6/status/2101334430... (559 chars)",
        "createdAt": "Sun Dec 06 02:17:14 +0100 2026"
      },
      {
        "id": 7381276,
        "thumbnail": "https://safebooru.org/thumbnails/862/thumbnail_78505d39c676d1fe0c39ace9f5411e2f.jpg",
        "contentUrl": "https://safebooru.org/images/862/78505d39c676d1fe0c39ace9f5411e2f.jpeg",
        "sampleUrl": "https://safebooru.org/images/862/78505d39c676d1fe0c39ace9f5411e2f.jpeg",
        "score": 2,
        "uploader": "pro_of_tags",
        "tags": [
          "1other",
          ":&lt;",
          "animal",
          "... (+12 item lainnya)"
        ],
        "rating": "safe",
        "md5": "78505d39c676d1fe0c39ace9f5411e2f",
        "width": 644,
        "he
... (dipotong, total 3047 karakter)
*/
