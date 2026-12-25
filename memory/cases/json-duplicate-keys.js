/*---
group: containers
title: JSON with the same key 100,001 times
---*/
function step(i) {
  var o = JSON.parse("{" + '"a":1,'.repeat(100000) + '"a":1}');
  delete o.a;
  keep.push(o);
}
