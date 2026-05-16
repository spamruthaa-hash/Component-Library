import fs from "node:fs";
import path from "node:path";

const logoPath = path.resolve("public/logo.svg");
let svg = fs.readFileSync(logoPath, "utf8");

const match = svg.match(/xlink:href="(data:image\/png;base64,[^"]+)"/);
if (!match) {
  console.error("No embedded PNG found in logo.svg");
  process.exit(1);
}

const dataUri = match[1];
const imageTag = `<image x="291" y="0" width="259" height="77" preserveAspectRatio="xMidYMid meet" href="${dataUri}"/>`;

svg = svg.replace(
  /<rect x="291"[^>]*\/>\s*<defs>[\s\S]*<\/defs>/,
  imageTag
);

fs.writeFileSync(logoPath, svg);
console.log("Updated", logoPath, "→", fs.statSync(logoPath).size, "bytes");
