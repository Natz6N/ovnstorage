/**
 * Example Scraper: OpenFdaScraper (openfda)
 * Cara exec:
 *   node examples/cjs/scrapers/openfda.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("openfda", envConfig("openfda"));
  const res = await client.searchDrugLabels("ibuprofen", 2);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4241 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": {
    "total": 1159,
    "skip": 0,
    "limit": 10,
    "results": [
      {
        "id": "4bd1345d-d116-426e-825f-bbf29381746a",
        "brandName": [
          "Ibuprofen Dye Free"
        ],
        "genericName": [
          "IBUPROFEN"
        ],
        "substanceName": [
          "IBUPROFEN"
        ],
        "manufacturerName": [
          "CVS Pharmacy"
        ],
        "purpose": [
          "Purpose Pain reliever/fever reducer"
        ],
        "indicationsAndUsage": [
          "Uses temporarily relieves minor aches and pains due to: headache toothache backache menstrual cramps the common cold muscular aches minor pain of arthritis temporarily reduces fever"
        ],
        "warnings": [
          "Warnings Allergy alert: Ibuprofen may cause a severe allergic reaction, especially in people allergic to aspirin. Symptoms may include: rash facial swelling asthma (wheezing) hives skin reddening shock blisters If an allergic reaction occurs, stop use and seek... (2615 chars)"
        ],
        "dosageAndAdministration": [
          "Directions do not take more than directed the smallest effective dose should be used adults and children 12 years and over: take 1 tablet every 4 to 6 hours while symptoms persist if pain or fever does not respond to 1 tablet, 2 tablets may be used do not exce... (351 chars)"
        ],
        "route": [
          "ORAL"
        ],
        "packageNdc": [
          "59779-438-12",
          "59779-438-15",
          "59779-438-13"
        ],
        "effectiveTime": "20260429"
      },
      {
        "id": "ec4746b3-2707-40c5-bb70-58a42f46c249",
        "brandName": [
          "care one ibuprofen"
        ],
        "genericName": [
          "IBUPROFEN"
        ],
        "substanceName": [
          "IBUPROFEN"
        ],
        "manufacturerName": [
          "American Sales Company"
        ],
        "purpose": [
          "Purposes Pain reliever/fever reducer"
        ],
        "indicationsAndUsage": [
          "Uses • temporarily relieves minor aches and pains due to: • headache • muscular aches • minor pain of arthritis • toothache • backache • the common cold • menstrual cramps • temporarily reduces fever"
        ],
        "warnings": [
          "Warnings Allergy alert: Ibuprofen may cause a severe allergic reaction, especially in people allergic to aspirin. Symptoms may include: • hives • facial swelling • asthma (wheezing) • shock • skin reddening • rash • blisters If an allergic reaction occurs, sto... (2726 chars)"
        ],
        "dos
... (dipotong, total 5031 karakter)
*/
