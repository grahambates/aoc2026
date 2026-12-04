const fs = require("fs");
const input = fs.readFileSync("input.txt").toString();

const lines = input
  .trim()
  .split("\n")
  .map((v) => v.split(""));

let total = 0;
for (const line of lines) {
  const l = line.length;
  console.log(line.join(""));
  for (let i = 0; i < l; i++) {
    const patLen = i + 1;
    let pattern = line.slice(0, patLen);
    let match = true;
    for (let j = 0; j < l; j++) {
      const k = j % patLen;
      if (line[j] !== pattern[k] && line[j] !== "?") {
        if (pattern[k] === "?") {
          pattern[k] = line[j];
        } else {
          match = false;
          break;
        }
      }
    }
    if (match) {
      console.log("   found pattern " + pattern.join("") + ": " + patLen);
      total += patLen;
      break;
    }
  }
}

console.log("total: " + total);
