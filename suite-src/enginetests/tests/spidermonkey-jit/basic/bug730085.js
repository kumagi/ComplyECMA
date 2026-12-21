/*---
description: jit basic/bug730085.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");
var calledToString = false;
assertThrowsInstanceOf(function () { Object.prototype.hasOwnProperty.call(null,
                      {toString: function () { calledToString = true; }}); },
                       TypeError);
assertEq(calledToString, true);

;__ce.end(undefined);
