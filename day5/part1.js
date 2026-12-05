const input = "[oct] [*7] [4] [0->3] [9] [*6] [1->9] [/3] [bksp]";

const buttons = input.split(" ");

function evalSequence(buttonSequence) {
  let value = 0;
  for (const button of buttonSequence) {
    if (button.length === 3) {
      value = Number(String(value) + button[1]);
    } else if (button[1] === "*") {
      value *= Number(button[2]);
    } else if (button[1] === "/") {
      value = Math.floor(value / Number(button[2]));
    } else if (button[2] === "-") {
      value = Number(String(value).replaceAll(button[1], button[4]));
    } else if (button === "[oct]") {
      value = Number(value.toString(8));
    } else if (button === "[bksp]") {
      const s = String(value);
      if (s.length == 1) {
        value = 0;
      } else {
        value = Number(s.substring(0, s.length - 1));
      }
    }
  }
  return value;
}

const seqs = [];
for (let i = 0; i < buttons.length; i++) {
  const v1 = buttons[i];
  seqs.push([v1]);
  for (let j = 0; j < buttons.length; j++) {
    const v2 = buttons[j];
    seqs.push([v1, v2]);
    for (let k = 0; k < buttons.length; k++) {
      const v3 = buttons[k];
      seqs.push([v1, v2, v3]);
    }
  }
}

let total = 0;
const nums = new Set();
for (const seq of seqs) {
  const res = evalSequence(seq);
  if (!nums.has(res)) {
    console.log(`${res}: ${seq.join("")}`);
    nums.add(res);
    total += res;
  }
}

console.log("total: " + total);
