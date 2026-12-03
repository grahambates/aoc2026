const fs = require("fs");
const inputText = fs.readFileSync("input.txt").toString();
const items = inputText
  .split("\n")
  .filter(Boolean)
  .map((v) => Number(v.trim()));

let totals = new Array(1000).fill(0);
for (let v of items) {
  totals[v]++;
}
totals = totals.map((v) => (v > 0 ? v : Infinity));

const i1 = totals.indexOf(Math.min(...totals));
totals[i1] = Infinity;
const i2 = totals.indexOf(Math.min(...totals));
totals[i2] = Infinity;
const i3 = totals.indexOf(Math.min(...totals));

console.log(i1 * i2 * i3);
