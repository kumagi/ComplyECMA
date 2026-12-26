/*---
description: echojs symbol-isConcatSpreadable1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

var a = [],
    b = [],
    c = [1, 2, 3];
b[Symbol.isConcatSpreadable] = false;
a = a.concat(b);
console.log(a[0] === b);

a = a.concat(c);
console.log(a.length === 4);

;__ce.end("true\ntrue\n");
