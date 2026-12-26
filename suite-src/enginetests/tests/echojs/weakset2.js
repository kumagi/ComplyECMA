/*---
description: echojs weakset2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// adapted from kangax's tests

var obj1 = {},
    obj2 = {};
var weakset = new WeakSet([obj1, obj2]);

console.log(weakset.has(obj1) && weakset.has(obj2));

;__ce.end("true\n");
