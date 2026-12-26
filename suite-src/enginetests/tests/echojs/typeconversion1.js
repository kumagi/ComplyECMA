/*---
description: echojs typeconversion1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
console.log(1 == 1);
console.log(1 == "1");
console.log("1" == 1);
console.log("1" == "1");

console.log(1 === 1);
console.log(1 === "1");
console.log("1" === 1);
console.log("1" === "1");

console.log(1 != 1);
console.log(1 != "1");
console.log("1" != 1);
console.log("1" != "1");

console.log(1 !== 1);
console.log(1 !== "1");
console.log("1" !== 1);
console.log("1" !== "1");

;__ce.end("true\ntrue\ntrue\ntrue\ntrue\nfalse\nfalse\ntrue\nfalse\nfalse\nfalse\nfalse\nfalse\ntrue\ntrue\nfalse\n");
