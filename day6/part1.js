const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

let connections = {};
input.split("\n").map((v) => {
  const parts = v.split("-");
  const id = parts[0];
  const list = parts[1].split(",");
  connections[id] = list;
});

// Add backlinks
for (const k1 in connections) {
  for (const k2 of connections[k1]) {
    if (!connections[k2]) {
      connections[k2] = [];
    }
    if (!connections[k2].includes(k1)) {
      connections[k2].push(k1);
    }
  }
}

// Create copy with edges and corners removed
function removeOuter(connections) {
  const out = {};
  for (const k in connections) {
    const links = connections[k];
    if (links.length > 3) {
      out[k] = connections[k].filter((k1) => {
        return connections[k1].length > 3;
      });
    }
  }
  return out;
}

// Repeat until one item left
while (Object.keys(connections).length > 1) {
  connections = removeOuter(connections);
}
console.log(Object.keys(connections)[0]);
