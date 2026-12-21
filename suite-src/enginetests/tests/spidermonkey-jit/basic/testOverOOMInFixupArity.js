/*---
description: jit basic/testOverOOMInFixupArity.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function foo() {
    bar(1,2,3,4,5,6,7,8,9);
}

function bar() {
    foo(1,2,3,4,5,6,7,8,9);
}

var caught = false;
try {
    foo();
} catch (e) {
    caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
