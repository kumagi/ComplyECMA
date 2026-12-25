/*---
group: containers
title: 32 arguments objects with every index deleted
---*/
var f = new Function(
  Array.from({ length: 2048 }, function (_, i) {
    return "p" + i;
  }).join(","),
  "return arguments;"
);
var vals = [];
for (var q = 0; q < 2048; q++) vals.push(1);
function step(i) {
  for (var k = 0; k < 32; k++) {
    var a = f.apply(null, vals);
    for (var j = 0; j < 2048; j++) delete a[j];
    keep.push(a);
  }
}
