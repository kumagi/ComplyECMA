/*---
title: 1,000 long strings in a v-flag character class
---*/
var p = "a".repeat(3000),
  a = [];
for (var i = 0; i < 1000; i++) a.push(p + String(i));
result = new RegExp("[\\q{" + a.join("|") + "}]", "v").test("b");
