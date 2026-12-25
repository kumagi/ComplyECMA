/*---
group: containers
title: A Map with 19,999 of 20,000 entries deleted
---*/
function step(i) {
  var x = new Map();
  for (var j = 0; j < 20000; j++) x.set(j, j);
  x.forEach(function () {});
  for (j = 0; j < 19999; j++) x.delete(j);
  keep.push(x);
}
