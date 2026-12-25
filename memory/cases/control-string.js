/*---
group: control
title: A 1 MiB string used once
---*/
function step(i) {
  var s = bigString(i);
  if (s.charCodeAt(9) === 1) keep.push(s);
}
