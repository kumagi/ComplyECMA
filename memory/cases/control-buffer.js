/*---
group: control
title: A 1 MiB buffer used once
---*/
function step(i) {
  var b = bigBuffer();
  b[0] = i;
}
