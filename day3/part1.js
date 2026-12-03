const fs = require("fs");
const input = fs.readFileSync("input.txt").toString();

const grid = input.trim().split("\n");

const w = grid[0].length;
const h = grid.length;

let count = 0;
for (let y = 0; y < h - 1; y++) {
  for (let x = 0; x < w - 1; x++) {
    const tl = grid[y][x];
    if (tl === "#") {
      const maxW = Math.min(w - x, h - y);
      for (let i = 1; i < maxW; i++) {
        const tr = grid[y][x + i];
        const bl = grid[y + i][x];
        const br = grid[y + i][x + i];
        if (tr === "#" && bl === "#" && br === "#") {
          count++;
        }
      }
    }
  }
}

console.log(count);
