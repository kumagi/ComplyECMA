/*---
group: containers
title: A spread copy with every property deleted
---*/
var src = { a: 1 };
for (var q = 0; q < 65536; q++) src[q] = null;
function step(i) {
  var c = { ...src };
  for (var j = 0; j < 65536; j++) delete c[j];
  delete c.a;
  keep.push(c);
}
