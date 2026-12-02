// SPDX-License-Identifier: MIT
// One Pack, One Seriously Upgraded Bowl — writes the recipe to /output/entry.txt
// The recipe is kept under the 1000-character gate: exact amounts, timed
// steps with heat levels, two variations and three anti-soggy tips.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `MISO-BUTTER NOODLES (1 pack noodles, keep its sachet).
BROTH: 350 ml water; 1 tsp miso; 1 tsp butter; 1/2 tsp sesame oil; 1 tsp rice vinegar; 1/2 tsp chilli crisp.
PROTEIN: 60 g chicken thigh (or 80 g firm tofu).
VEG: 50 g spinach, 30 g sweetcorn, 40 g scallion.
EGG: 1 egg, jammy. TOPPINGS: sesame seeds; nori, torn.
METHOD: 1) Boil water on high. Egg, 6.5 min, ice water 2 min; peel, halve. 2) Same water, medium-high: chicken, 2 min. 3) Noodles + sachet, 2 min. 4) Off heat, stir in miso and butter, 30 sec. 5) Fold in spinach, sweetcorn, 30 sec. 6) Bowl: noodles, ladle broth, top with egg, scallion, sesame, nori; drizzle oil, vinegar, crisp.
VARIATIONS: 1) Spicy peanut — butter swaps for peanut butter + lime. 2) Breakfast bowl — chicken becomes crispy bacon + fried egg.
TIPS: 1) Cook noodles 30 sec short of packet time — they finish in the broth, springy not soggy. 2) Miso off the boil, so its depth stays. 3) Acid last — vinegar brightens rich butter, so it tastes balanced, not greasy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${[...recipe].length} chars)`);
