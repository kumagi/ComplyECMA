/*---
description: jit basic/testDeepBailWhileRecording.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = {};
var arr = [o,o,o,o,o,o,o,o,o,o,o,o,o];
var out = [];

const OUTER = 10;

for (var i = 0; i < 10; ++i) {
    for (var j = 0; j < arr.length; ++j) {
        out.push(String.prototype.indexOf.call(arr[i], 'object'));
    }
}

assertEq(out.length, 10 * arr.length);
for (var i = 0; i < out.length; ++i)
    assertEq(out[i], 1);

;__ce.end(undefined);
