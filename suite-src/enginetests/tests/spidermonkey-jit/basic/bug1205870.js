/*---
description: jit basic/bug1205870.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

// Make sure that unboxed arrays can be created with all possible inline
// capacities for the different sizes.
var bools = [];
var ints = [];
var doubles = [];
for (var i = 0; i < 150; i++) {
    bools.push(false);
    ints.push(0);
    doubles.push(0.5);
}
for (var i = 0; i < 150; i++) {
    bools = bools.slice(1);
    ints = ints.slice(1);
    doubles = doubles.slice(1);
}

;__ce.end(undefined);
