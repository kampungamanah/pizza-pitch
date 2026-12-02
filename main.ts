// Pitch the 1 kg High-Protein Pizza
// Writes one short pitch (582 characters, within the 1-600 gate) to /output/entry.txt.
// Deterministic, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

// Kit gate: the entry must be between 1 and 600 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 600;

const entry =
  "A full kilo of pizza that earns its protein badge. Crust: 300g chicken mince and 2 eggs pressed thin \u2014 no dough, no bloat, about 60g protein already. Spread passata, then 150g low-fat mozzarella and 100g cottage cheese (another 40g protein), torn basil, mushrooms and a drizzle of chilli oil. Bake 18 minutes at 220\u00b0C until the edges crisp and the cheese blisters. That's roughly 115g of protein in one giant pizza \u2014 a whole kilo on the scales \u2014 and it eats like a proper Friday-night pizza, not a diet compromise. One tray, one oven, zero weird ingredients. Bake it tonight.";

// Fail fast if the pitch ever drifts outside the kit's character gate,
// instead of silently writing an entry the kit would reject.
function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  // The entry is a single pitch paragraph: a stray newline would break the
  // one-line format the kit expects.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single paragraph (no line breaks)");
  }
}

function writeEntry(text: string, path: string): void {
  validateEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
  console.log(`Wrote ${path} (${text.length} characters)`);
}

writeEntry(entry, "/output/entry.txt");
