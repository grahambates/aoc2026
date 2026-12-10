const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

const regions = input.split("\n\n").map((r) => r.split("\n"));

function processRegion(region) {
  const w = region[0].length;
  const h = region.length;
  console.log(`${w} x ${h}`);

  let count = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (region[y][x] === "@") {
        const d = walk(region, [x, y]);
        count += d;
      }
    }
  }
  return count;
}

function walk(region, [x, y], visited = {}) {
  visited[`${x},${y}`] = true;

  // Coordinates and cell values for each direction
  const dirs = [
    [x, y - 1],
    [x, y + 1],
    [x - 1, y],
    [x + 1, y],
  ];
  const vals = dirs.map(([x, y]) => region[y][x]);

  // Any neighbours reach shelter?
  if (vals.includes("S")) {
    return Object.keys(visited).length;
  }

  // Walk all valid directions
  let min = Infinity;
  for (let i = 0; i < 4; i++) {
    if (vals[i] === "." && !visited[dirs[i].join(",")]) {
      min = Math.min(min, walk(region, dirs[i], { ...visited }));
    }
  }
  return min;
}

let result = 1;
for (const region of regions) {
  result *= processRegion(region);
}
console.log(result);
