/*---
description: jit basic/testIncElem3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var arr;
for (var j = 0; j < 18; ++j ) {
    arr = [,];
    ++arr[0];
}
assertEq(isNaN(arr[0]), true);

;__ce.end(undefined);
