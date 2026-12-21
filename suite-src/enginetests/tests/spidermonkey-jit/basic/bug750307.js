/*---
description: jit basic/bug750307.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");
var g = newGlobal();
var a = g.RegExp("x");
Object.defineProperty(a, "ignoreCase", {value: undefined});
a.toString();

;__ce.end(undefined);
