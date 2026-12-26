/*---
description: echojs weakset1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// adapted from kangax's tests

var obj1 = {},
    obj2 = {};
var weakset = new WeakSet();

weakset.add(obj1);
weakset.add(obj1);

console.log(weakset.has(obj1));

;__ce.end("true\n");
