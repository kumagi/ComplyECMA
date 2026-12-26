/*---
description: echojs array6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var arr = ["hello world", "goodbye world"];

console.log(arr.join("."));
console.log(arr.join());

;__ce.end("hello world.goodbye world\nhello world,goodbye world\n");
