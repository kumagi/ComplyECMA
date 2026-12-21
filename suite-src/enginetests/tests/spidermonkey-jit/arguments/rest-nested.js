/*---
description: jit arguments/rest-nested.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(...rest) {
    function nested () {
        return rest;
    }
    return nested;
}
assertEq(f(1, 2, 3)().toString(), [1, 2, 3].toString());
;__ce.end(undefined);
