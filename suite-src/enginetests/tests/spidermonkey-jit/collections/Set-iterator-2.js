/*---
description: jit collections/Set-iterator-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Nested for-of loops can iterate over a Set.

var map = new Set(['a', 'b']);
var log = '';
for (let x of map) {
    log += x + ':'
    for (let y of map)
        log += y;
    log += ';'
};
assertEq(log, 'a:ab;b:ab;');

;__ce.end(undefined);
