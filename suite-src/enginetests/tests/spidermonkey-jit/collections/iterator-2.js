/*---
description: jit collections/iterator-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of on an empty collection does not execute the loop body or modify the loop variable.

function test(empty) {
    var x = 'unchanged';
    for (x of empty)
        throw fit;
    assertEq(x, 'unchanged');
}

test([]);
test(new Map);
test(new Set);
;__ce.end(undefined);
