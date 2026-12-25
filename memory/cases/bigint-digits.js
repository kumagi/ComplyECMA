/*---
group: pieces
title: 300 digits of a huge BigInt
---*/
function step(i) {
  keep.push(((1n << 3400000n) + BigInt(i)).toString(16).slice(0, 300));
}
