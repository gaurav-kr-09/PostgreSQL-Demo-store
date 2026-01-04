import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";
import "dotenv/config";

//initalize arcjet
export const aj = arcjet({
  key: process.env.ARCJET_KEY,
  characteristics: ["ip.src"],
  rules: [
    //shield protects our apps from common attacks e.g SQL Injection, XSS, CSRF attacks
    shield({ mode: "LIVE" }),

    // Block Bots
    detectBot({
      mode: "LIVE",
      allow: [
        "CATEGORY: SEARCH_ENGINE" // Block all bots except search engine
      ],
    }),

    //rate limiting
    tokenBucket({
      mode: "LIVE",
      refillRate: 30,
      interval: 5,
      capacity: 20,
    }),
  ]
});