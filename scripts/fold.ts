// Fold budget per current job, as JSON. profile-sync reads this instead of counting bullets by hand.
import { fileURLToPath } from "node:url";
import { currentJobs } from "../src/data/content.ts";

export const FOLD_CAP = 10;

export function foldState() {
  return currentJobs.map((j) => {
    const insertIndex = (j.lede ? 1 : 0) + (j.visible ?? 6);
    const folded = Math.max(0, j.receipts.length - insertIndex);
    return { id: j.id, insertIndex, folded, cap: FOLD_CAP, room: FOLD_CAP - folded, firstFolded: j.receipts[insertIndex] ?? null };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(foldState(), null, 2));
