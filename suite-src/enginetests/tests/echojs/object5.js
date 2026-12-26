/*---
description: echojs object5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var key = undefined;
var obj = {};

console.log(obj[key]);

obj[key] = "hello world";

console.log(obj[key]);

obj[null] = "goodbye, world";
console.log(obj[null]);
console.log(obj[undefined]);

;__ce.end("undefined\nhello world\ngoodbye, world\nhello world\n");
