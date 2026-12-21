/*---
description: jit arguments/rest-disallow-arguments-strict.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [onlyStrict]
---*/
"use strict";
load(libdir + "asserts.js");
assertThrowsInstanceOf(function () {
    eval("(function (...arguments) {})");
}, SyntaxError);
assertThrowsInstanceOf(function () {
    eval("(function (...eval) {})");
}, SyntaxError);

;__ce.end(undefined);
