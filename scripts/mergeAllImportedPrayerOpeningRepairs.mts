import { readFile, writeFile } from "node:fs/promises";

type Row = { index: number; input: string; output: string | null; error: string | null };

async function rows(path: string) {
  return (await readFile(path, "utf8")).split("\n").filter(Boolean).map(line => JSON.parse(line) as Row);
}

async function indexMap(path: string) {
  const value = JSON.parse(await readFile(path, "utf8")) as { indices?: number[]; local_indices?: number[] };
  return value.indices ?? value.local_indices ?? [];
}

async function main() {
  const first = await rows("/tmp/watchman-imported-prayer-opening-repair-output.jsonl");
  const retry = await rows("/tmp/watchman-imported-prayer-opening-repair-retry-output.jsonl");
  const firstMap = await indexMap("/tmp/watchman-imported-prayer-opening-repair-retry-map.json");
  const merged = [...first];
  retry.forEach((row, position) => {
    if (row.output && !row.error) merged[firstMap[position]!] = { ...row, index: firstMap[position]! };
  });
  for (const chunk of [1, 2, 3]) {
    const output = await rows(`/tmp/watchman-opening-repair-chunk-${chunk}-output.jsonl`);
    const map = await indexMap(`/tmp/watchman-opening-repair-chunk-${chunk}-map.json`);
    if (output.length !== map.length) throw new Error(`Chunk ${chunk} has ${output.length} rows for ${map.length} inputs.`);
    output.forEach((row, position) => {
      if (row.output && !row.error) merged[map[position]!] = { ...row, index: map[position]! };
    });
    if (chunk === 3) {
      const finalSix = await rows("/tmp/watchman-opening-repair-final-six-output.jsonl");
      const finalSixMap = await indexMap("/tmp/watchman-opening-repair-final-six-map.json");
      if (finalSix.length !== finalSixMap.length) throw new Error(`Final six has ${finalSix.length} rows for ${finalSixMap.length} inputs.`);
      finalSix.forEach((row, position) => {
        const originalIndex = map[finalSixMap[position]!];
        if (row.output && !row.error) merged[originalIndex!] = { ...row, index: originalIndex! };
      });
    }
  }
  merged.sort((left, right) => left.index - right.index);
  const errors = merged.filter(row => row.error || !row.output);
  await writeFile("/tmp/watchman-imported-prayer-opening-repair-final-output.jsonl", `${merged.map(row => JSON.stringify(row)).join("\n")}\n`);
  console.log(JSON.stringify({ rows: merged.length, remainingErrors: errors.length, failedIndexes: errors.map(row => row.index) }, null, 2));
  if (errors.length) process.exit(1);
}

main().catch(error => { console.error(error); process.exit(1); });
