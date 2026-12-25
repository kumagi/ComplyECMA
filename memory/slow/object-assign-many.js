/*---
title: Object.assign with 100,000 sources
---*/
var s = {},
  i;
for (i = 0; i < 60; i++) s["p" + i] = i;
var g = new Array(100000).fill(s);
g[0] = {};
result = Object.keys(Object.assign.apply(null, g)).length;
