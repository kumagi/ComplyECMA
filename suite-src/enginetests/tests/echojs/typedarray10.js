/*---
description: echojs typedarray10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

var arr = Int32Array.of(101, 99, 77, 67, 4);
var iter;

// 1. Go for keys()
var keys = arr.keys();
while (!(iter = keys.next()).done) console.log(iter.value);

console.log();

// 2. Go for values()
var values = arr.values();
while (!(iter = values.next()).done) console.log(iter.value);

;__ce.end("0\n1\n2\n3\n4\n\n101\n99\n77\n67\n4\n");
