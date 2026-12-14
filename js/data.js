/* =====================================================================
   Coco Sweets — swappable site data (edit here, no build needed)
   ---------------------------------------------------------------------
   Everything marked PLACEHOLDER is not confirmed yet. Change the value,
   save, and every page picks it up on load (main.js reads this file).
   Prices written into the HTML are the no-JavaScript fallback: update those too.
   ===================================================================== */
var COCO_DATA = {
  /* Contact + business facts (confirmed) */
  whatsapp: "923705824945",            // digits only, used for wa.me links
  whatsappDisplay: "+92 370 5824945",
  hours: "Winter hours: 4 PM – 11 PM",
  deliveryMin: 1500,                   // PKR order total for Attock-wide delivery

  /* PLACEHOLDER: Ice Cream Boba Shake price (from Dino's mockup, not confirmed) */
  iceCreamBobaShake: { m: 400, l: 500 },

  /* PLACEHOLDER: Signature Gift Box price range in PKR (from the mockup) */
  giftBox: { min: 1500, max: 4500 },

  /* HIDDEN: the reviews section was removed from the pages until real reviews
     come in. The rating and sample reviews below are not shown anywhere. */
  rating: { show: true, score: "5.0", count: 4, source: "Google Maps" },

  /* PLACEHOLDER: the two sample reviews from the mockup. Replace with real
     customer reviews (text + first name) and set sample:false. Don't add
     made-up reviews. */
  reviews: [
    { text: "The boba shake actually pops! Kids finished theirs before we got home.", name: "Customer name", sample: true },
    { text: "Ordered the family combo for a Friday night. Fresh, generous and delivered fresh.", name: "Customer name", sample: true }
  ],

  /* PLACEHOLDER: the sample review on the Happy Coco mockup page */
  happyReview: { text: "They set up the whole birthday table and the cake looked exactly like the sketch.", name: "Customer name", sample: true }
};
if (typeof window !== "undefined") window.COCO_DATA = COCO_DATA;
