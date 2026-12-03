const fs = require("fs");
const inputText = fs.readFileSync("input.txt").toString();
const program = inputText.trim().split("");

const steps = {
  r: {
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
    r: 6,
  },
  o: {
    y: 1,
    g: 2,
    b: 3,
    v: 4,
    r: 5,
    o: 6,
  },
  y: {
    g: 1,
    b: 2,
    v: 3,
    r: 4,
    o: 5,
    y: 6,
  },
  g: {
    b: 1,
    v: 2,
    r: 3,
    o: 4,
    y: 5,
    g: 6,
  },
  b: {
    v: 1,
    r: 2,
    o: 3,
    y: 4,
    g: 5,
    b: 6,
  },
  v: {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  },
};

let current = "r";
let total = 0;

for (let i = 0; i < program.length; i++) {
  const next = program[i];
  const stepSize = steps[current][next];
  console.log(`${current} -> ${next} + ${stepSize} = ${total + stepSize}`);
  total += stepSize;
  current = next;
}

console.log(total);
