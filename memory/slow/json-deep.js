/*---
title: JSON.stringify of 5,000 nested arrays
---*/
var a = [];
for (var i = 0; i < 4999; i++) a = [a];
result = JSON.stringify(a).length;
