/*---
group: containers
title: An object after redefining and deleting 32,768 indices
---*/
function step(i) {
  var o = {};
  for (var j = 0; j < 32768; j++) o[j] = j;
  for (j = 0; j < 32768; j++) Object.defineProperty(o, j, { enumerable: false });
  for (j = 0; j < 32768; j++) delete o[j];
  keep.push(o);
}
