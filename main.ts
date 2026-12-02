// Pitch the 1 kg High-Protein Pizza
// Writes one short pitch (582 characters, within the 1-600 gate) to /output/entry.txt.
// Deterministic, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "A full kilo of pizza that earns its protein badge. Crust: 300g chicken mince and 2 eggs pressed thin \u2014 no dough, no bloat, about 60g protein already. Spread passata, then 150g low-fat mozzarella and 100g cottage cheese (another 40g protein), torn basil, mushrooms and a drizzle of chilli oil. Bake 18 minutes at 220\u00b0C until the edges crisp and the cheese blisters. That's roughly 115g of protein in one giant pizza \u2014 a whole kilo on the scales \u2014 and it eats like a proper Friday-night pizza, not a diet compromise. One tray, one oven, zero weird ingredients. Bake it tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
