/*---
description: echojs array37.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// test array-with-holes length
var arr = [, ,];
console.log(arr.length);
for (var el of arr) {
    console.log(el);
}

;__ce.end("2\nundefined\nundefined\n");
