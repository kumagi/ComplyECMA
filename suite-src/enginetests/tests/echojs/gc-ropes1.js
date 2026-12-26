/*---
description: echojs gc-ropes1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var parts = [];
for (var i = 0; i < 50; i++) parts.push("x" + i);
var s = "";
for (var i = 0; i < 50; i++) s = s + "," + parts[i];
console.log(s.length);
console.log(s.substring(0, 30));
console.log(s === s.split("").join(""));

;__ce.end("190\n,x0,x1,x2,x3,x4,x5,x6,x7,x8,x9\ntrue\n");
