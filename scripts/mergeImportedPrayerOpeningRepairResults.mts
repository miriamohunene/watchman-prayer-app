import { readFile, writeFile } from "node:fs/promises";

type Row = { index: number; input: string; output: string | null; error: string | null };

async function rows(path: string) {
  return (await readFile(path, "utf8")).split("\n").filter(Boolean).map(line => JSON.parse(line) as Row);
}

async function main() {
  const initial = await rows("/tmp/watchman-imported-prayer-opening-repair-output.jsonl");
  const retry = await rows("/tmp/watchman-imported-prayer-opening-repair-retry-output.jsonl");
  const { indices } = JSON.parse(await readFile("/tmp/watchman-imported-prayer-opening-repair-retry-map.json", "utf8")) as { indices: number[] };
  if (retry.length !== indices.length) throw new Error(`Expected ${indices.length} retry rows, found ${retry.length}.`);
  const merged = [...initial];
  retry.forEach((row, retryIndex) => { merged[indices[retryIndex]!] = { ...row, index: indices[retryIndex]! }; });
  merged.sort((left, right) => left.index - right.index);
  await writeFile("/tmp/watchman-imported-prayer-opening-repair-merged-output.jsonl", `${merged.map(row => JSON.stringify(row)).join("\n")}\n`);
  console.log(JSON.stringify({ rows: merged.length, remainingErrors: merged.filter(row => row.error || !row.output).length }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
