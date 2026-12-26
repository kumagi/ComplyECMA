/*---
description: echojs cond5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = 4 || 5;
var b = 4 && 5;

if (a === 4 && b === 5) console.log("hello world");
else console.log("goodbyte world");

;__ce.end("hello world\n");
