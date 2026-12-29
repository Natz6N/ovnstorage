/**
 * Example Scraper: ThreadsScraper (threads)
 * Cara exec:
 *   node examples/cjs/scrapers/threads.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("threads", envConfig("threads"));
  const res = await client.getProfile("zuck");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (2658 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "id": "63055343223",
    "pk": "63055343223",
    "username": "zuck",
    "fullName": "Mark Zuckerberg",
    "biography": "Mostly superintelligence and MMA takes",
    "profilePicUrl": "https://scontent.cdninstagram.com/v/t51.82787-19/825322135_17989325280103224_1252773933700107438_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=107&ig_cache_key=GJdqMTE4yxEvMuk-AK5MEFZBv2IRbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=43db74&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2Zp... (598 chars)",
    "hdProfilePics": [
      {
        "url": "https://scontent.cdninstagram.com/v/t51.82787-19/825322135_17989325280103224_1252773933700107438_n.jpg?stp=dst-jpg_s320x320_tt6&_nc_cat=107&ig_cache_key=GJdqMTE4yxEvMuk-AK5MEFZBv2IRbmNDAQAB3203200j-ccb7-5&ccb=7-5&_nc_sid=43db74&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2Zp... (598 chars)",
        "width": 320,
        "height": 320
      },
      {
        "url": "https://scontent.cdninstagram.com/v/t51.82787-19/825322135_17989325280103224_1252773933700107438_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=107&ig_cache_key=GJdqMTE4yxEvMuk-AK5MEFZBv2IRbmNDAQAB6406400j-ccb7-5&ccb=7-5&_nc_sid=43db74&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2Zp... (598 chars)",
        "width": 640,
        "height": 640
      }
    ],
    "followerCount": 6507053,
    "isVerified": true,
    "isPrivate": false,
    "bioLinks": [],
    "profileUrl": "https://www.threads.com/@zuck",
    "threadsCountText": "6,5 jt Pengikut • 185 Utas • Mostly superintelligence and MMA takes. Lihat diskusi percakapan dengan @zuck.",
    "publicViewCount": null,
    "posts": [
      {
        "id": "4054360848835164482_63055343223",
        "pk": "4054360848835164482",
        "fbid": "18102311675394638",
        "code": "DhD-7YKEjlC",
        "url": "https://www.threads.com/@zuck/post/DhD-7YKEjlC",
        "takenAt": 1797537498,
        "mediaType": 8,
        "author": {
          "id": "63055343223",
          "pk": "63055343223",
          "username": "zuck",
          "fullName": "Mark Zuckerberg",
          "biography": null,
          "profilePicUrl": "https://scontent.cdninstagram.com/v/t51.82787-19/825322135_17989325280103224_1252773933700107438_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=107&ig_cache_key=GJdqMTE4yxEvMuk-AK5MEFZBv2IRbmNDAQAB1501500j-ccb7-5&ccb=7-5&_nc_sid=43db74&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2Zp... (598 chars)",
          "hdProfilePics": "[MaxDepth]",
          "followerCount": null,
          "isVerified": true,
          "isPrivate": false,
          "bioLinks": "[MaxDepth]"
        },
        "caption": {
          "text": "Welcome baby Leo! ❤️",
   
... (dipotong, total 5685 karakter)
*/
