/*---
description: echojs tostring4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var arr = [1, 2, 3];
arr.toString = Object.prototype.toString;
console.log(arr.toString());

;__ce.end("[object Array]\n");
