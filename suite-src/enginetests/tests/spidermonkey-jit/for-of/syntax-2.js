/*---
description: jit for-of/syntax-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// "of" is not a keyword.

var of;

Function("var of;");

function of(of) {}

;__ce.end(undefined);
