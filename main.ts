// Kitchen Perfumery: an inspired-by Black Opium recipe for beginners.
// Design: a 30.0 g (about 30 ml) batch at roughly 18% fragrance load.
// Coffee and vanilla dominate as the sweet gourmand heart; jasmine and
// orange blossom soften it; pear and pink pepper give a bright top;
// patchouli and cedar ground the dry-down. Every amount is at least 0.3 g
// so it can be weighed on an ordinary 0.1 g kitchen scale, and the grams
// sum exactly to 30.0 g with perfumer's alcohol as the carrier. The only
// diluted material is the potent pear ester, stated as 10% in alcohol.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Inspired by Black Opium's public notes only — beginner 30.0g (~30ml) batch, ~18% fragrance.
Coffee+vanilla are the sweet heart; jasmine+orange blossom soften it; pear+pink pepper brighten the top; patchouli+cedar ground it.
Weigh on a 0.1g kitchen scale into a clean glass bottle, base first: vanilla absolute 1.5g, coffee absolute 1.2g, patchouli oil 0.4g, cedarwood oil 0.3g, jasmine absolute 0.6g, orange blossom absolute 0.6g, pink pepper oil 0.3g, pear accord (ethyl 2,4-decadienoate, 10% in alcohol) 0.5g, then perfumer's alcohol (or 190-proof ethanol) 24.6g. Total 30.0g. Warm thick absolutes in hand to pour.
Cap, shake 1 minute. Macerate 2 weeks in a cool, dark cupboard, shaking gently daily, then rest 3 days; label with date. If cloudy, filter through a coffee filter into a spray bottle.
Patch-test one spray on inner elbow, wait 24 hours; stop if redness/itching. Flammable: keep from flame/heat. External use only; avoid eyes/broken skin; keep from children.`;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry text is blank");
  if (text.length > 1000) throw new Error(`entry text too long: ${text.length} chars`);
  const lower = text.toLowerCase();
  const required = [
    "coffee",
    "vanilla",
    "jasmine",
    "orange blossom",
    "pear",
    "pink pepper",
    "patchouli",
    "cedar",
    "patch-test",
    "macerate",
  ];
  for (const word of required) {
    if (!lower.includes(word)) throw new Error(`missing required word: ${word}`);
  }
}

validate(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECIPE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${outFile} (${RECIPE.length} chars)`);
