/*---
group: control
title: An array of 131,072 numbers used once
---*/
function step(i) {
  var a = [];
  for (var j = 0; j < 131072; j++) a.push(i);
}
