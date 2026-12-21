/*---
description: jit arguments/rest-nested-arguments.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(...rest) {
    function nested() {
        return arguments.length;
    }
    return nested;
}
assertEq(f()(1, 2, 3), 3);

;__ce.end(undefined);
