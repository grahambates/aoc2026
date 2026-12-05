const input = "[oct] [*7] [4] [0->3] [9] [*6] [1->9] [/3] [bksp]";
// const input = "[9] [*9] [/2] [1->9] [oct] [bksp]";

const buttons = input.split(" ");

function evalSequence(buttonSequence) {
  let value = 0;
  for (const button of buttonSequence) {
    let newValue;
    if (button.length === 3) {
      newValue = Number(String(value) + button[1]);
    } else if (button[1] === "*") {
      newValue = value * Number(button[2]);
    } else if (button[1] === "/") {
      newValue = Math.floor(value / Number(button[2]));
    } else if (button[2] === "-") {
      newValue = Number(String(value).replaceAll(button[1], button[4]));
    } else if (button === "[oct]") {
      newValue = Number(value.toString(8));
    } else if (button === "[bksp]") {
      const s = String(value);
      if (s.length == 1) {
        newValue = 0;
      } else {
        newValue = Number(s.substring(0, s.length - 1));
      }
    }
    if (String(newValue).length <= 4) {
      value = newValue;
    }
  }
  return value;
}

let total = 0;
const nums = new Set();

function addSeq(seqIn = [], depth = 0) {
  for (let i = 0; i < buttons.length; i++) {
    const seq = [...seqIn];
    seq.push(buttons[i]);
    const res = evalSequence(seq);
    if (!nums.has(res)) {
      total += res;
      console.log(`${res}: ${seq.join("")} = ${total}`);
      nums.add(res);
      addSeq(seq, depth + 1);
    }
  }
}

addSeq();

console.log("total: " + total);
