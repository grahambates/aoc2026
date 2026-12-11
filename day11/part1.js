const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

// const input = `acc = acc + 48 if acc < 460
// acc = 1538 - acc
// acc = 2109 - acc if acc > 1055
// acc = acc + 513
// acc = acc + -8 if acc > 1554
// acc = 3937 - acc
// acc = 4773 - acc if acc > 2385
// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385
// acc = acc + -359`;

const statements = input.split("\n").map(parseStatment);

function parseStatment(line) {
  const [operation, condition] = line.substring(6).split(" if ");
  const [v1, op, v2] = operation.split(" ");
  const parsed = {
    op: {
      v1,
      op,
      v2,
    },
    condition: null,
  };
  if (condition) {
    const [v1, op, v2] = condition.split(" ");
    parsed.condition = { v1, op, v2 };
  }
  return parsed;
}

function evalStatement(acc, statment) {
  if (statment.condition) {
    const { v1, op, v2 } = statment.condition;
    const a = v1 === "acc" ? acc : Number(v1);
    const b = v2 === "acc" ? acc : Number(v2);
    if (op === "<") {
      if (a >= b) {
        return acc;
      }
    } else if (op === ">") {
      if (a <= b) {
        return acc;
      }
    }
  }

  const { v1, op, v2 } = statment.op;
  const a = v1 === "acc" ? acc : Number(v1);
  const b = v2 === "acc" ? acc : Number(v2);

  if (op === "+") {
    return a + b;
  } else if (op === "-") {
    return a - b;
  }
}

let acc = 2026;
for (const s of statements) {
  acc = evalStatement(acc, s);
}

console.log(acc);
