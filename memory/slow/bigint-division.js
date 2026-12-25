/*---
title: Divide a BigInt with an awkward bit pattern by itself
---*/
var m0 = (1n << 19n) + 1n,
  s0 = m0 - 1n,
  y0 = (1n << s0) + 1n;
var y = (y0 << s0) | ((1n << s0) - 1n),
  m = 2n * m0 - 1n;
for (var i = 1; i < 3; i++) {
  var nm = 2n * m - 1n;
  y = y << (nm - m);
  m = nm;
}
result = String(y / y) + String((y + 1n) % y);
