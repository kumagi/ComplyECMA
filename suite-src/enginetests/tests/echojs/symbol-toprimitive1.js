/*---
description: echojs symbol-toprimitive1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

var a = {};
a[Symbol.toPrimitive] = function () {
    return 7;
};
console.log(a == 7);

;__ce.end("true\n");
