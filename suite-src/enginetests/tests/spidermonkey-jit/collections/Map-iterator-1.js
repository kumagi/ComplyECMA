/*---
description: jit collections/Map-iterator-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of can be used to iterate over a Map twice.

var map = new Map([['a', 0], ['b', 1], ['c', 2]]);
var log = '';

for (let i = 0; i < 2; i++) {
    for (let [k, v] of map)
        log += k + v;
    log += ';'
}
assertEq(log, 'a0b1c2;a0b1c2;');

;__ce.end(undefined);
