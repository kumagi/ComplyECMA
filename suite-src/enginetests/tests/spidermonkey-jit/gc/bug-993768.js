/*---
description: jit gc/bug-993768.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var SECTION = "";
gcPreserveCode()
gczeal(9, 1000);
function test() {
    var f32 = new Float32Array(10);
    f32[0] = 5;
    var i = 0;
    for (var j = 0; j < 10000; ++j) {
        f32[i + 1] = f32[i] - 1;
        SECTION += 1;
    }
} 
test();

;__ce.end(undefined);
