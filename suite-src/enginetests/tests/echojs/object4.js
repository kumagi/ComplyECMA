/*---
description: echojs object4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var obj = {
    str: "hello world",
};

var __hasProp = Object.prototype.hasOwnProperty;

console.log(__hasProp.call(obj, "str"));

;__ce.end("true\n");
