/*---
description: echojs stricteq1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log("hi " + "there" === "hi there");

var hi = "hi ";
var there = "there";

console.log(hi + there === "hi there");
console.log(hi + there === hi + there);

;__ce.end("true\ntrue\ntrue\n");
