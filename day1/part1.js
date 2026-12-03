const fs = require("fs");
const inputText = fs.readFileSync("input.txt").toString();
const items = inputText
  .split("\n")
  .filter(Boolean)
  .map((v) => Number(v.trim()));

const totals = new Array(1000).fill(0);
for (let v of items) {
  totals[v]++;
}

const i1 = totals.indexOf(Math.max(...totals));
totals[i1] = 0;
const i2 = totals.indexOf(Math.max(...totals));
totals[i2] = 0;
const i3 = totals.indexOf(Math.max(...totals));

console.log(i1 * i2 * i3);
