const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();
const rows = input.split("\n");
const grid = rows.map((r) => r.split(""));

const h = grid.length;
const w = grid[0].length;

let = changed = false;
do {
  changed = false;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = grid[y][x];
      if (c !== ".") {
        continue;
      }

      let u = null;
      let d = null;
      let l = null;
      let r = null;

      // u
      if (y === 0) {
        u = false;
      } else {
        let a = grid[y - 1][x];
        if (a !== ".") {
          if (["#", "-", "L", "J"].includes(a)) {
            u = false;
          } else if (["|", "F", "7"].includes(a)) {
            u = true;
          }
        }
      }

      // l
      if (x === 0) {
        l = false;
      } else {
        let a = grid[y][x - 1];
        if (a !== ".") {
          if (["#", "|", "J", "7"].includes(a)) {
            l = false;
          } else if (["-", "F", "L"].includes(a)) {
            l = true;
          }
        }
      }

      // d
      if (y === h - 1) {
        d = false;
      } else {
        let a = grid[y + 1][x];
        if (a !== ".") {
          if (["#", "-", "F", "7"].includes(a)) {
            d = false;
          } else if (["|", "L", "J"].includes(a)) {
            d = true;
          }
        }
      }

      // r
      if (x === w - 1) {
        r = false;
      } else {
        let a = grid[y][x + 1];
        if (a !== ".") {
          if (["#", "|", "F", "L"].includes(a)) {
            r = false;
          } else if (["-", "J", "7"].includes(a)) {
            r = true;
          }
        }
      }

      let newV;
      // two connections known, in same state?
      if ((u === true && d === true) || (l === false && r == false)) {
        newV = "|";
      } else if ((l === true && r === true) || (u === false && d == false)) {
        newV = "-";
      } else if ((u === true && r === true) || (d === false && l == false)) {
        newV = "L";
      } else if ((u === true && l === true) || (d === false && r == false)) {
        newV = "J";
      } else if ((d === true && r === true) || (u === false && l == false)) {
        newV = "F";
      } else if ((d === true && l === true) || (u === false && r == false)) {
        newV = "7";
      }

      if (newV) {
        grid[y][x] = newV;
        changed = true;
      }
    }
  }
} while (changed);

const times = {
  ["|"]: 2,
  ["-"]: 3,
  ["F"]: 5,
  ["7"]: 7,
  ["L"]: 11,
  ["J"]: 13,
};

let time = 0;
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const baseTime = times[grid[y][x]];
    if (baseTime) {
      time += baseTime * (1 + (x * 1000 + y));
    }
  }
}

console.log(time);
