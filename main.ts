import * as fs from "node:fs";
import * as path from "node:path";
const inputDir = "/input";
const outputDir = "/output";
fs.mkdirSync(outputDir, { recursive: true });
const files = fs.readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
for (const file of files) {
  const id = file.slice(0, -3);
  const data = fs.readFileSync(path.join(inputDir, file));
  const text = data.toString("utf8");
  const lines = text.length === 0 ? [] : text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  const out = [];
  for (const line of lines) {
    try {
      const value = JSON.parse(line);
      if (value !== null && typeof value === "object" && !Array.isArray(value)) out.push(line);
    } catch {}
  }
  fs.writeFileSync(path.join(outputDir, id + ".out"), out.length ? out.join("\n") + "\n" : "");
}
