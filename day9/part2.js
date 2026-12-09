const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

const rows = input.split("\n");
const grid = rows.map((r) => r.split(""));

const hashCount = input.match(/#/g).length;

const h = grid.length;
const w = grid[0].length;

const nodeCount = w * h - hashCount;

const links = {
  ["#"]: [],
  ["|"]: ["u", "d"],
  ["-"]: ["l", "r"],
  ["F"]: ["d", "r"],
  ["7"]: ["d", "l"],
  ["L"]: ["u", "r"],
  ["J"]: ["u", "l"],
};

// true = definitely connected, false = definitely not connected, null = unknown
function getPossibleConnections(x, y) {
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
      u = links[a].includes("d");
    }
  }

  // l
  if (x === 0) {
    l = false;
  } else {
    let a = grid[y][x - 1];
    if (a !== ".") {
      l = links[a].includes("r");
    }
  }

  // d
  if (y === h - 1) {
    d = false;
  } else {
    let a = grid[y + 1][x];
    if (a !== ".") {
      d = links[a].includes("u");
    }
  }

  // r
  if (x === w - 1) {
    r = false;
  } else {
    let a = grid[y][x + 1];
    if (a !== ".") {
      r = links[a].includes("l");
    }
  }

  return { u, d, l, r };
}

function getCandidates(x, y) {
  const dirs = getPossibleConnections(x, y);
  const out = [];
  for (const candidate of ["|", "-", "F", "7", "L", "J"]) {
    let isPossible = true;
    const candidateDirs = links[candidate];
    for (const d of ["u", "d", "l", "r"]) {
      if (
        (dirs[d] === false && candidateDirs.includes(d)) ||
        (dirs[d] === true && !candidateDirs.includes(d))
      ) {
        isPossible = false;
        break;
      }
    }
    if (isPossible) {
      out.push(candidate);
    }
  }
  return out;
}

function fillUnknowns() {
  // Keep filling unknowns until no more can be filled
  let = changed = false;
  do {
    changed = false;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const c = grid[y][x];
        if (c !== ".") {
          continue;
        }

        const { u, d, l, r } = getPossibleConnections(x, y);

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
}

// Candidates for a position that pass the closed loop test
function getValidCandidates(x, y) {
  return getCandidates(x, y).filter((c) => testCandidate(x, y, c));
}

function testCandidate(x, y, candidate) {
  // temporarily set the candidate
  const was = grid[y][x];
  grid[y][x] = candidate;

  const loopCount = walk(x, y);

  // restore
  grid[y][x] = was;
  return loopCount === 0 || loopCount === nodeCount;
}

function walk(x, y) {
  let lastDir = null;
  const opposite = { u: "d", d: "u", l: "r", r: "l" };
  let x1 = x;
  let y1 = y;
  let i = 0;

  while (true) {
    const tile = grid[y1][x1];
    if (tile === "." || tile === "#") {
      return 0;
    }
    for (const d of links[tile]) {
      if (d !== opposite[lastDir]) {
        if (d === "u") {
          y1--;
        } else if (d === "d") {
          y1++;
        } else if (d === "l") {
          x1--;
        } else if (d === "r") {
          x1++;
        }
        lastDir = d;
        break;
      }
    }
    i++;
    if (x === x1 && y === y1) {
      return i;
    }
  }
}

function getTime() {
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
  return time;
}

function findLoop() {
  // Find all unknowns
  const unknowns = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (grid[y][x] === ".") {
        unknowns.push({ x, y });
      }
    }
  }

  // Fill each unknown with first candidate until we hit a dead end
  // Step back to previous cell and try next candidate
  // when all candidates are exhausted, step back another level
  const validCandidates = [];
  for (let i = 0; i < unknowns.length; ) {
    console.log(`${i}:`);
    const { x, y } = unknowns[i];
    if (!validCandidates[i]) {
      validCandidates[i] = getValidCandidates(x, y);
    }
    const selectedIndex = validCandidates[i].indexOf(grid[y][x]);
    const next = validCandidates[i][selectedIndex + 1];
    if (!next) {
      grid[y][x] = ".";
      validCandidates.pop();
      i--;
    } else {
      grid[y][x] = next;
      i++;
    }
  }
}

function printGrid() {
  console.log(grid.map((r) => r.join("")).join("\n"));
}

fillUnknowns();
findLoop();

console.log(getTime());
