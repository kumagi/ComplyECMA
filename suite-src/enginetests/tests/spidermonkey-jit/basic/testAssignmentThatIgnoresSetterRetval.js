/*---
description: jit basic/testAssignmentThatIgnoresSetterRetval.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = {
    set x(v) {
        return 42;
    }
};

for (var i = 0; i < 10; ++i) {
    var z = o.x = "choose me";
    assertEq(z, "choose me");
}

;__ce.end(undefined);
