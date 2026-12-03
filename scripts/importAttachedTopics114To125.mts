import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { writeFile } from "node:fs/promises";

const execFileAsync = promisify(execFile);
const SOURCE_DOCX = process.env.WATCHMAN_TOPICS_114_125_SOURCE ?? "/home/ubuntu/upload/MFM_Prayer_Points_Topics_114-125_1-30_Each_Session.docx";

type ParsedPoint = { order: number; prayer: string };
type ParsedTopic = { sourceNumber: number; sourceLabel: string; points: ParsedPoint[] };

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function normalizePrayerClosing(value: string) {
  const compact = value.replace(/\s+/g, " ").trim();
  if (/in\s+Jesus[’']\s+name\.\s+Amen\.$/i.test(compact)) return compact;
  if (/in\s+Jesus[’']\s+name\.?$/i.test(compact)) return compact.replace(/in\s+Jesus[’']\s+name\.?$/i, "in Jesus’ name. Amen.");
  return `${compact.replace(/[.!?]+$/, "")}, in Jesus’ name. Amen.`;
}

async function readParagraphs() {
  const { stdout } = await execFileAsync("unzip", ["-p", SOURCE_DOCX, "word/document.xml"], { maxBuffer: 20 * 1024 * 1024 });
  return Array.from(stdout.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g), match =>
    Array.from(match[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g), text => decodeXml(text[1]!)).join("").replace(/\s+/g, " ").trim(),
  ).filter(Boolean);
}

function parseTopics(paragraphs: string[]) {
  const headings = paragraphs.filter(paragraph => /^TOPIC\s+(11[4-9]|12[0-5])\s+[—-]/i.test(paragraph));
  if (headings.length !== 12) throw new Error(`Expected 12 topic headings, found ${headings.length}.`);
  const topics: ParsedTopic[] = [];
  for (let index = 0; index < headings.length; index += 1) {
    const heading = headings[index]!;
    const match = heading.match(/^TOPIC\s+(\d+)\s+[—-]\s*(.+)$/i);
    if (!match) throw new Error(`Invalid topic heading: ${heading}`);
    const sourceNumber = Number(match[1]);
    const start = paragraphs.indexOf(heading);
    const end = index + 1 < headings.length ? paragraphs.indexOf(headings[index + 1]!) : paragraphs.length;
    const rawPoints = paragraphs.slice(start + 1, end);
    if (rawPoints.length !== 30) throw new Error(`Topic ${sourceNumber} has ${rawPoints.length} points, expected 30.`);
    const points = rawPoints.map((paragraph, pointIndex) => {
      const point = paragraph.match(/^(\d+)\.\s+(.+)$/);
      if (!point || Number(point[1]) !== pointIndex + 1) throw new Error(`Invalid point ${sourceNumber}/${pointIndex + 1}.`);
      return { order: pointIndex + 1, prayer: normalizePrayerClosing(point[2]!.trim()) };
    });
    topics.push({ sourceNumber, sourceLabel: match[2]!.trim().replace(/\s+/g, " "), points });
  }
  return topics;
}

function render(topics: ParsedTopic[]) {
  return [
    "// Complete 114–125 prayer sessions imported from MFM_Prayer_Points_Topics_114-125_1-30_Each_Session.docx.",
    "// Source wording is preserved; only the app-required Jesus-name closing is normalized.",
    "",
    "export type AttachedTopics114To125Record = { sourceNumber: number; sourceLabel: string; points: readonly { order: number; prayer: string }[] };",
    "",
    `export const attachedTopics114To125 = ${JSON.stringify(topics, null, 2)} as const satisfies readonly AttachedTopics114To125Record[];`,
    "",
  ].join("\n");
}

async function main() {
  const topics = parseTopics(await readParagraphs());
  await writeFile("shared/attachedTopics114To125.ts", render(topics));
  console.log(JSON.stringify({ topics: topics.length, points: topics.reduce((total, topic) => total + topic.points.length, 0), labels: topics.map(topic => `${topic.sourceNumber}: ${topic.sourceLabel}`) }, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
