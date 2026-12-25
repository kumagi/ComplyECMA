/*---
title: 40,000 object literals with different keys
---*/
var ie = eval,
  q = 0;
for (var j = 0; j < 100; j++) {
  var t = [];
  for (var p = 0; p < 400; p++) {
    q++;
    t.push("({a" + q + ":0,b" + (q % 97) + ":0,c" + (q % 89) + ":0})");
  }
  ie(t.join(";"));
}
result = q;
