/*---
description: jit arguments/strict-osr-shadowed-args.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [onlyStrict]
---*/

"use strict";

function loop(a) {
    a = arguments.length;
    var result = 0;
    for (var i = 0; i < 5000; i++) {
        result += a;
    }
    return result;
}

assertEq(loop(11), 5000);

;__ce.end(undefined);
