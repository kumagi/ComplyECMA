/*---
group: unreachable
title: Long property names, each deleted again
---*/
var o = Object.create(null);
function step(i) {
  var p = "k".repeat(1000);
  for (var j = 0; j < 1000; j++) {
    var k = p + i + "_" + j;
    o[k] = 1;
    delete o[k];
  }
}
