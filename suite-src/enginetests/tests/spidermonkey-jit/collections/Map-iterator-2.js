/*---
description: jit collections/Map-iterator-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Nested for-of loops can iterate over a Map.

var map = new Map([['a', 0], ['b', 1]]);
var log = '';
for (let [k0, v0] of map) {
    log += k0 + v0 + ':'
    for (let [k1, v1] of map)
        log += k1 + v1;
    log += ';'
};
assertEq(log, 'a0:a0b1;b1:a0b1;');

;__ce.end(undefined);
