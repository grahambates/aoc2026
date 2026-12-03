const fs = require("fs");
let input = fs.readFileSync("input.txt").toString();

const grid = input.trim().split("\n");

const w = grid[0].length;
const h = grid.length;

let count = 0;
for (let y = 0; y < h - 1; y++) {
  for (let x = 0; x < w - 1; x++) {
    const tl = grid[y][x];
    if (tl === "#") {
      const maxW = w - x;
      const maxH = h - y;
      for (let i = 1; i < maxW; i++) {
        for (let j = 0; j < maxH; j++) {
          let _x = x + i;
          let _y = y + j;
          const tr = grid[_y][_x];
          _x -= j;
          _y += i;
          const bl = grid[_y]?.[_x];
          _x -= i;
          _y -= j;
          const br = grid[_y]?.[_x];
          if (tr === "#" && bl === "#" && br === "#") {
            count++;
          }
        }
      }
    }
  }
}

console.log(count);
