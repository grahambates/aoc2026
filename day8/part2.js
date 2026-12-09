const seed = "qwdbpkgr";
const start = 1614;
const len = 16;

const l = seed.length - 1;

function getIndex(i) {
  let t = 0;
  let n = 0;
  while (t + l < i) {
    t += ++n;
  }
  const d = t + l - i;
  return n - 1 + d;
}

let pw = "";
for (let i = 0; i < len; i++) {
  let j = start + 100000000000000 + i - 1;
  do {
    j = getIndex(j);
  } while (j > seed.length - 1);
  pw += seed[j];
}

console.log(pw);
