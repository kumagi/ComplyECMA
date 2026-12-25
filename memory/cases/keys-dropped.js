/*---
group: unreachable
title: Long property names of a dropped object
---*/
function step(i) {
  var o = {};
  var p = "k".repeat(1000);
  for (var j = 0; j < 1000; j++) o[p + i + "_" + j] = 1;
}
