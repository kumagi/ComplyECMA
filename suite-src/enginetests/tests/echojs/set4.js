/*---
description: echojs set4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var s = new Set();
s.add("lasagna");
s.add("pizza");
s.add("pasta");
s.add("pizza");
s.add("salad");

// Simple iterator with the for..of statement.
for (var value of s) console.log(value);

;__ce.end("lasagna\npizza\npasta\nsalad\n");
