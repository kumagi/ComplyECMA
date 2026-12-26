/*---
description: echojs weakmap1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

// adapted from kangax's tests

var key = {};
var weakmap = new WeakMap();

weakmap.set(key, 123);

console.log(weakmap.has(key) && weakmap.get(key) === 123);

;__ce.end("true\n");
