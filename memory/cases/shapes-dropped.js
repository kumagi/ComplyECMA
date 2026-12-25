/*---
group: unreachable
title: Objects that never share a layout
---*/
function step(i) {
  for (var j = 0; j < 8000; j++) {
    var o = {};
    o["k" + i + "_" + j] = 1;
    o["c" + j] = 2;
  }
}
