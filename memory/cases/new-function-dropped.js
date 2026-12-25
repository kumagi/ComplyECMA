/*---
group: unreachable
title: The prototype of an object a dropped function has read
---*/
function step(i) {
  var o = Object.create({ x: 1, big: bigBuffer() });
  var f = new Function("o", "return o.x;//" + i);
  for (var j = 0; j < 20; j++) f(o);
}
