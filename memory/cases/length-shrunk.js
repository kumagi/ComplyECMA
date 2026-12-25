/*---
group: containers
title: An array shortened from 131,072 elements to 512
---*/
function step(i) {
  var a = new Array(131072);
  for (var j = 0; j < 131072; j++) a[j] = 1.5;
  a.length = 32768;
  a.length = 8192;
  a.length = 2048;
  a.length = 512;
  keep.push(a);
}
