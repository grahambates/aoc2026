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
  for (let i = 1; i <= l; i++) {
    let pattern = line.slice(0, i);
    let j;
    let match = true;
    for (j = 0; j < l; j++) {
      const k = j % pattern.length;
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
      console.log("   found pattern " + pattern.join("") + ": " + i);
      total += i;
      break;
    }
  }
}

console.log("total: " + total);
