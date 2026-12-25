/*---
title: indexOf in an array of 300,000 scattered elements
---*/
var a = [];
for (var i = 0; i < 300000; i++) a[i * 1000 + 1000000] = 1;
result = a.indexOf(2);
