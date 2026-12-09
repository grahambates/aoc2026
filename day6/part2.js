const fs = require("fs");
const input = fs.readFileSync("input.txt").toString().trim();

let links = {};
input.split("\n").map((v) => {
  const parts = v.split("-");
  const id = parts[0];
  const list = parts[1].split(",");
  links[id] = list;
});

// Add backlinks
for (const k1 in links) {
  for (const k2 of links[k1]) {
    if (!links[k2]) {
      links[k2] = [];
    }
    if (!links[k2].includes(k1)) {
      links[k2].push(k1);
    }
  }
}

let dist = 0;
const nodes = {};

// Create copy with edges and corners removed
function removeOuter(connections) {
  const out = {};
  for (const k in connections) {
    const links = connections[k];
    if (links.length > 3) {
      out[k] = connections[k].filter((k1) => {
        return connections[k1].length > 3;
      });
    } else {
      const isCorner = links.length === 2;
      nodes[k] = { dist, isCorner };
    }
  }
  dist++;
  return out;
}

// Clone object
let currentLinks = JSON.parse(JSON.stringify(links));

// Remove outer perimeter until only center is left
while (Object.keys(currentLinks).length > 1) {
  currentLinks = removeOuter(currentLinks);
}
// Start building coords relative to center, with center at 0,0
const centerKey = Object.keys(currentLinks)[0];

nodes[centerKey] = { dist, coord: [0, 0], isCorner: false };

// Default first connection of center to be at 1,0
const centerCons = links[centerKey];
let coord = [1, 0];
nodes[centerCons[0]].coord = coord;

// Populate coords of the 3 other center connections relative to the first
for (let i = 0; i < 3; i++) {
  if (isOpposite(centerCons[i], centerCons[i + 1])) {
    coord = coord.map((v) => -v);
  } else {
    coord = [coord[1], coord[0]];
  }
  nodes[centerCons[i + 1]].coord = coord;
}

function isOpposite(k1, k2) {
  for (const k of links[k1]) {
    if (links[k].includes(k2) && k !== centerKey) {
      return false;
    }
  }
  return true;
}

// Populate coords of corners around the center
for (const k in nodes) {
  const node = nodes[k];
  if (node.dist === dist - 1 && node.isCorner) {
    const coord = [0, 0];
    for (const k1 of links[k]) {
      if (nodes[k1].dist === dist - 1) {
        if (nodes[k1].coord[0] !== 0) {
          coord[0] = nodes[k1].coord[0];
        }
        if (nodes[k1].coord[1] !== 0) {
          coord[1] = nodes[k1].coord[1];
        }
      }
    }
    node.coord = coord;
  }
}

// We now have first two levels mapped - center and its perimeter

// Start iterating by level, starting at dist 2 from center (dist var is center dist from edge)
for (let i = 2; i <= dist; i++) {
  const currLevel = dist - i;
  const prevLevel = currLevel + 1;
  // console.log("level " + i);

  for (const k in links) {
    if (nodes[k].dist !== currLevel) continue;
    const currentNode = nodes[k];
    const currentNeighbours = links[k];

    // Walk neighbours at previous level to find mid points
    for (const nk of currentNeighbours) {
      if (nodes[nk].dist !== prevLevel) continue;
      const innerNeighbour = nodes[nk];

      // Which coord component is fixed and which is variable
      let fixedComp, varComp;

      // look for mid point along any edge where one component of inner neighbour is zero
      if (innerNeighbour.coord?.[0] === 0) {
        fixedComp = 1;
        varComp = 0;
      } else if (innerNeighbour.coord?.[1] === 0) {
        fixedComp = 0;
        varComp = 1;
      } else {
        // Skip all others
        continue;
      }

      // Set current node coord base on inner neighbour
      currentNode.coord = [0, 0];
      const signedFixed = innerNeighbour.coord[fixedComp] > 0 ? i : -i;
      currentNode.coord[fixedComp] = signedFixed;
      // console.log(k, currentNode.coord, "midpoint");

      // walk from current (mid) point along current level
      for (let mnk of currentNeighbours) {
        if (nodes[mnk].dist !== currLevel) continue;

        // need to find sign of variable component
        let innerNeighbour = links[mnk].find(
          (k) => nodes[k].dist === prevLevel,
        );
        // Variable component of inner neighbour from center is 1 or -1
        // this gives us the sign of the current signedVar
        let signedInc = nodes[innerNeighbour].coord[varComp];

        let walkKey = mnk;
        let signedVar = signedInc; // incremented value for variable component
        while (walkKey) {
          nodes[walkKey].coord = [];
          nodes[walkKey].coord[fixedComp] = signedFixed;
          nodes[walkKey].coord[varComp] = signedVar;

          // console.log(walkKey, distMap[walkKey].coord);
          if (nodes[walkKey].isCorner) {
            break;
          }

          signedVar += signedInc; // increment
          // Find next key to walk
          // Should keep goining until corner
          walkKey = links[walkKey].find(
            (k) => nodes[k].dist === currLevel && !nodes[k].coord,
          );
        }
      }
    }
  }
}

// Add bias to match references
function getCoord(k) {
  const n = nodes[k];
  let x = n.coord[0] + 40;
  let y = n.coord[1] + 46;
  return `(${x},${y})`;
}

// Verify reference examples
console.log(getCoord("1"));
console.log(getCoord("2"));
console.log(getCoord("3"));

// Print result
console.log(getCoord("2026"));
