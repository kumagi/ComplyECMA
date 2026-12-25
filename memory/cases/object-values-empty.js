/*---
group: containers
title: Empty results of Object.values
---*/
var o = {};
for (var q = 0; q < 1024; q++) Object.defineProperty(o, "k" + q, { value: q, enumerable: false });
function step(i) {
  for (var j = 0; j < 64; j++) keep.push(Object.values(o));
}
