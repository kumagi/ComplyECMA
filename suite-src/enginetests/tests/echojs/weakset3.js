/*---
description: echojs weakset3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// adapted from kangax's tests

var weakset = new WeakSet();
var obj = {};
console.log(weakset.add(obj) === weakset);

;__ce.end("true\n");
