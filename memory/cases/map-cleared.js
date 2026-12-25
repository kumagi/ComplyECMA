/*---
group: containers
title: A Map of 20,000 entries after clear()
---*/
function step(i) {
  var x = new Map();
  for (var j = 0; j < 20000; j++) x.set(j, j);
  x.clear();
  keep.push(x);
}
