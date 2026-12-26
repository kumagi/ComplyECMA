/*---
description: echojs weakmap2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// adapted from kangax's tests

var key1 = {};
var key2 = {};
var weakmap = new WeakMap([
    [key1, 123],
    [key2, 456],
]);

console.log(
    weakmap.has(key1) && weakmap.get(key1) === 123 && weakmap.has(key2) && weakmap.get(key2) === 456
);

;__ce.end("true\n");
