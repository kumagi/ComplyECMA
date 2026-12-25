/*---
title: for-in over an array that starts at 100,000,000
---*/
var a = [],
  n = 0;
for (var i = 0; i < 200000; i++) a[100000000 + i] = 1;
for (var k in a) n++;
result = n;
