/*---
description: jit collections/iterator-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// collection.iterator() returns an iterator object.

load(libdir + "iteration.js");

function test(obj, name) {
    var iter = obj[Symbol.iterator]();
    assertEq(typeof iter, "object");
    assertEq(iter instanceof Iterator, false); // Not a legacy Iterator.
    assertEq(iter.toString(), "[object " + obj.constructor.name + " Iterator]");
}

test([]);
test(new Map);
test(new Set);

;__ce.end(undefined);
