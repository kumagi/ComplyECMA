/*---
description: jit basic/testBug529147.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var magicNumbers = [1, -1, 0, 0];
var magicIndex = 0;

var sum = 0;

function foo(n) {
    for (var i = 0; i < n; ++i) {
        sum += 10;
        bar();
    }
}

function bar() {
    var q = magicNumbers[magicIndex++];
    if (q != -1) {
        sum += 1;
        foo(q);
    }
}

foo(3);
assertEq(sum, 43);

;__ce.end(undefined);
