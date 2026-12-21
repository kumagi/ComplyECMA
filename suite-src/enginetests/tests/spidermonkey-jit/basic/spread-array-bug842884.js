/*---
description: jit basic/spread-array-bug842884.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

assertThrowsInstanceOf(function () {
    var [] = [x, ...d];
}, ReferenceError);

;__ce.end(undefined);
