/*---
group: containers
title: An object after deleting 65,536 indices
---*/
function step(i) {
  var o = {};
  for (var j = 0; j < 65536; j++) o[j] = j;
  for (j = 0; j < 65536; j++) delete o[j];
  keep.push(o);
}
