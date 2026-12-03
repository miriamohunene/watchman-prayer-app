import { readFile, writeFile } from "node:fs/promises";

type Row = { index: number; input: string; output: string | null; error: string | null };

async function readRows(path: string) {
  return (await readFile(path, "utf8")).split("\n").filter(Boolean).map(line => JSON.parse(line) as Row);
}

async function main() {
  const original = await readRows("/tmp/watchman-imported-prayer-rewrite-output.jsonl");
  const retry = await readRows("/tmp/watchman-imported-prayer-rewrite-retry-output.jsonl");
  const mapping = JSON.parse(await readFile("/tmp/watchman-imported-prayer-rewrite-retry-map.json", "utf8")) as { indices: number[] };
  if (retry.length !== mapping.indices.length) throw new Error(`Expected ${mapping.indices.length} retry rows, found ${retry.length}.`);
  const merged = [...original];
  retry.forEach((row, retryIndex) => { merged[mapping.indices[retryIndex]!] = { ...row, index: mapping.indices[retryIndex]! }; });
  merged.sort((left, right) => left.index - right.index);
  await writeFile("/tmp/watchman-imported-prayer-rewrite-merged-output.jsonl", `${merged.map(row => JSON.stringify(row)).join("\n")}\n`);
  console.log(JSON.stringify({ total: merged.length, remainingErrors: merged.filter(row => row.error || !row.output).length }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
