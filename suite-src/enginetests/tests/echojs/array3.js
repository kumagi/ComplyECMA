/*---
description: echojs array3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var arr = ["hello world"];
arr.anotherprop = "hello world";
if (arr.length === 1) console.log(arr.anotherprop);

;__ce.end("hello world\n");
