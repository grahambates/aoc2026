function generatePassword(seed, start, len) {
  let v = seed;
  let i = 0;
  while (v.length < start + len) {
    const prefix = v.substring(i, i + i + 1);
    const p = prefix.split("").reverse();
    v += p.join("");
    i++;
    console.log(v);
  }
  return v.substring(start, start + len);
}

const seed = "qwdbpkgr";
const start = 1614;
const len = 16;

// const seed = "abcde";
// const start = 60;
// const len = 8;

console.log(generatePassword(seed, start - 1, len));
