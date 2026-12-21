/*---
description: jit collections/Map-iterator-add-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// map.iterator() is live: entries added during iteration are visited.

var map = new Map();
function force(k) {
    if (!map.has(k) && k >= 0)
        map.set(k, k - 1);
}
force(5);
var log = '';
for (let [k, v] of map) {
    log += k + ';';
    force(v);
}
assertEq(log, '5;4;3;2;1;0;');
assertEq(map.size, 6);

;__ce.end(undefined);
