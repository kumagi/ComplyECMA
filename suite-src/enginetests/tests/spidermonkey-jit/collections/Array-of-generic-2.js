/*---
description: jit collections/Array-of-generic-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Array.of passes the number of arguments to the constructor it calls.

var hits = 0;
function Herd(n) {
    assertEq(arguments.length, 1);
    assertEq(n, 5);
    hits++;
}
Herd.of = Array.of;
Herd.of("sheep", "cattle", "elephants", "whales", "seals");
assertEq(hits, 1);

;__ce.end(undefined);
