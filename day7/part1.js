const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

const instructions = {};
input.split("\n").forEach((line) => {
  const [loc, inst] = line.split(" is ");
  instructions[loc] = inst;
});

console.log(instructions);

const locations = {};

function lookupLoc(loc) {
  if (locations[loc]) {
    return locations[loc];
  }

  const inst = instructions[loc];
  let result;
  if (inst.startsWith("at ")) {
    result = inst
      .substring(3)
      .split(",")
      .map((coord) => {
        return Number(coord);
      });
  } else if (inst.startsWith("between ")) {
    const [a, b] = inst.substring(8).split(" and ");
    const aLoc = lookupLoc(a);
    const bLoc = lookupLoc(b);
    result = [
      aLoc[0] + (bLoc[0] - aLoc[0]) / 2,
      bLoc[1] + (aLoc[1] - bLoc[1]) / 2,
    ];
  } else if (inst.includes(" from ")) {
    const [dist, base] = inst.split(" from ");
    baseLoc = lookupLoc(base);
    const [x, y] = dist.split(",").map((coord) => {
      return Number(coord);
    });
    result = [baseLoc[0] + x, baseLoc[1] + y];
  } else {
    throw new Error(`unknown instruction ${inst}`);
  }

  locations[loc] = result;
  return result;
}

console.log(lookupLoc("SHOVEL"));
