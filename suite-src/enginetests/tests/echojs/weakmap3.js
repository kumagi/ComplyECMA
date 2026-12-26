/*---
description: echojs weakmap3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// adapted from kangax's tests

var weakmap = new WeakMap();
var key = {};
console.log(weakmap.set(key, 0) === weakmap);

;__ce.end("true\n");
